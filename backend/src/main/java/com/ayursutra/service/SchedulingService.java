package com.ayursutra.service;

import com.ayursutra.dto.SessionRequest;
import com.ayursutra.dto.SessionResponse;
import com.ayursutra.dto.SessionStatusUpdateRequest;
import com.ayursutra.entity.*;
import com.ayursutra.exception.DuplicateResourceException;
import com.ayursutra.exception.ResourceNotFoundException;
import com.ayursutra.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SchedulingService {

    private final TherapySessionRepository sessionRepository;
    private final TreatmentPlanRepository planRepository;
    private final PlanTherapyRepository planTherapyRepository;
    private final PatientRepository patientRepository;
    private final TherapistRepository therapistRepository;
    private final RoomRepository roomRepository;

    public SchedulingService(TherapySessionRepository sessionRepository,
                             TreatmentPlanRepository planRepository,
                             PlanTherapyRepository planTherapyRepository,
                             PatientRepository patientRepository,
                             TherapistRepository therapistRepository,
                             RoomRepository roomRepository) {
        this.sessionRepository = sessionRepository;
        this.planRepository = planRepository;
        this.planTherapyRepository = planTherapyRepository;
        this.patientRepository = patientRepository;
        this.therapistRepository = therapistRepository;
        this.roomRepository = roomRepository;
    }

    @Transactional
    public SessionResponse scheduleSession(SessionRequest request) {
        TreatmentPlan plan = planRepository.findById(request.getTreatmentPlanId())
                .orElseThrow(() -> new ResourceNotFoundException("Treatment plan not found with id: " + request.getTreatmentPlanId()));

        if (plan.getStatus() != TreatmentPlan.PlanStatus.APPROVED && plan.getStatus() != TreatmentPlan.PlanStatus.ACTIVE) {
            throw new IllegalArgumentException("Cannot schedule session for unapproved treatment plan. Plan must be APPROVED by physician.");
        }

        PlanTherapy planTherapy = planTherapyRepository.findById(request.getPlanTherapyId())
                .orElseThrow(() -> new ResourceNotFoundException("Plan therapy not found with id: " + request.getPlanTherapyId()));

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id: " + request.getPatientId()));

        Room room = null;
        if (request.getRoomId() != null) {
            room = roomRepository.findById(request.getRoomId())
                    .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + request.getRoomId()));
            validateRoomAvailability(room.getId(), request.getSessionDate(), request.getStartTime(), request.getEndTime(), null, room.getRoomName());
        }

        Therapist therapist = null;
        if (request.getTherapistId() != null) {
            therapist = therapistRepository.findById(request.getTherapistId())
                    .orElseThrow(() -> new ResourceNotFoundException("Therapist not found with id: " + request.getTherapistId()));
            validateTherapistAvailability(therapist.getId(), request.getSessionDate(), request.getStartTime(), request.getEndTime(), null, therapist.getFullName(), therapist.getMaxDailySessions());
        }

        TherapySession session = new TherapySession();
        session.setTreatmentPlan(plan);
        session.setPlanTherapy(planTherapy);
        session.setPatient(patient);
        session.setRoom(room);
        session.setTherapist(therapist);
        session.setSessionDate(request.getSessionDate());
        session.setStartTime(request.getStartTime());
        session.setEndTime(request.getEndTime());
        session.setStatus(TherapySession.SessionStatus.SCHEDULED);
        session.setNotes(request.getNotes());

        // Advance plan status to ACTIVE if it was APPROVED
        if (plan.getStatus() == TreatmentPlan.PlanStatus.APPROVED) {
            plan.setStatus(TreatmentPlan.PlanStatus.ACTIVE);
            planRepository.save(plan);
        }

        TherapySession saved = sessionRepository.save(session);
        return SessionResponse.fromEntity(saved);
    }

    @Transactional(readOnly = true)
    public List<SessionResponse> getSessions(LocalDate date, Long roomId, Long therapistId) {
        return sessionRepository.findSessions(date, roomId, therapistId).stream()
                .map(SessionResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public SessionResponse getSessionById(Long id) {
        TherapySession session = sessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Therapy session not found with id: " + id));
        return SessionResponse.fromEntity(session);
    }

    @Transactional
    public SessionResponse updateSessionStatus(Long id, SessionStatusUpdateRequest request) {
        TherapySession session = sessionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Therapy session not found with id: " + id));

        session.setStatus(request.getStatus());
        if (request.getCancellationReason() != null) {
            session.setCancellationReason(request.getCancellationReason());
        }
        if (request.getNotes() != null) {
            session.setNotes(request.getNotes());
        }

        TherapySession updated = sessionRepository.save(session);
        return SessionResponse.fromEntity(updated);
    }

    private void validateRoomAvailability(Long roomId, LocalDate date, java.time.LocalTime start, java.time.LocalTime end, Long excludeId, String roomName) {
        List<TherapySession> overlaps = sessionRepository.findRoomOverlaps(roomId, date, start, end, excludeId);
        if (!overlaps.isEmpty()) {
            throw new DuplicateResourceException(
                    String.format("Room '%s' has a scheduling conflict during %s - %s on %s", roomName, start, end, date)
            );
        }
    }

    private void validateTherapistAvailability(Long therapistId, LocalDate date, java.time.LocalTime start, java.time.LocalTime end, Long excludeId, String therapistName, Integer maxDaily) {
        List<TherapySession> overlaps = sessionRepository.findTherapistOverlaps(therapistId, date, start, end, excludeId);
        if (!overlaps.isEmpty()) {
            throw new DuplicateResourceException(
                    String.format("Therapist '%s' has a double-booking conflict during %s - %s on %s", therapistName, start, end, date)
            );
        }

        long dailyCount = sessionRepository.countTherapistSessionsOnDate(therapistId, date);
        int max = maxDaily != null ? maxDaily : 4;
        if (dailyCount >= max) {
            throw new IllegalArgumentException(
                    String.format("Therapist '%s' has reached maximum daily fatigue buffer (%d/%d sessions)", therapistName, dailyCount, max)
            );
        }
    }
}
