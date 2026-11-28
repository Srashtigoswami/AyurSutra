package com.ayursutra.controller;

import com.ayursutra.dto.ApiResponse;
import com.ayursutra.dto.SessionResponse;
import com.ayursutra.entity.FollowUp;
import com.ayursutra.entity.Room;
import com.ayursutra.entity.TherapySession;
import com.ayursutra.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final PatientRepository patientRepository;
    private final TherapySessionRepository sessionRepository;
    private final TherapistRepository therapistRepository;
    private final MedicineRepository medicineRepository;
    private final FollowUpRepository followUpRepository;
    private final RoomRepository roomRepository;

    public DashboardController(PatientRepository patientRepository,
                               TherapySessionRepository sessionRepository,
                               TherapistRepository therapistRepository,
                               MedicineRepository medicineRepository,
                               FollowUpRepository followUpRepository,
                               RoomRepository roomRepository) {
        this.patientRepository = patientRepository;
        this.sessionRepository = sessionRepository;
        this.therapistRepository = therapistRepository;
        this.medicineRepository = medicineRepository;
        this.followUpRepository = followUpRepository;
        this.roomRepository = roomRepository;
    }

    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboardSummary() {
        LocalDate today = LocalDate.now();

        long totalPatients = patientRepository.count();
        long upcomingSessions = sessionRepository.countBySessionDateAndStatus(today, TherapySession.SessionStatus.SCHEDULED)
                + sessionRepository.countBySessionDateAndStatus(today, TherapySession.SessionStatus.IN_PROGRESS);
        long completedSessions = sessionRepository.countBySessionDateAndStatus(today, TherapySession.SessionStatus.COMPLETED);
        long availableTherapists = therapistRepository.countByAvailableTrue();
        long lowStockMedicines = medicineRepository.countLowStock();
        long pendingFollowUps = followUpRepository.countByStatusAndScheduledDate(FollowUp.FollowUpStatus.SCHEDULED, today);

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("totalPatients", totalPatients);
        summary.put("upcomingSessions", upcomingSessions);
        summary.put("completedSessions", completedSessions);
        summary.put("availableTherapists", availableTherapists);
        summary.put("lowStockMedicines", lowStockMedicines);
        summary.put("pendingFollowUps", pendingFollowUps);

        return ResponseEntity.ok(ApiResponse.success(summary));
    }

    @GetMapping("/live-chambers")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getLiveChambers() {
        LocalDate today = LocalDate.now();
        List<Room> rooms = roomRepository.findAll();
        List<TherapySession> todaySessions = sessionRepository.findSessions(today, null, null);

        List<Map<String, Object>> chambers = new ArrayList<>();
        for (Room room : rooms) {
            Map<String, Object> roomData = new LinkedHashMap<>();
            roomData.put("roomId", room.getId());
            roomData.put("roomName", room.getRoomName());
            roomData.put("roomType", room.getRoomType());

            // Find current or next session
            Optional<TherapySession> activeSession = todaySessions.stream()
                    .filter(s -> s.getRoom() != null && s.getRoom().getId().equals(room.getId()))
                    .filter(s -> s.getStatus() == TherapySession.SessionStatus.IN_PROGRESS || s.getStatus() == TherapySession.SessionStatus.SCHEDULED)
                    .findFirst();

            if (activeSession.isPresent()) {
                roomData.put("currentSession", SessionResponse.fromEntity(activeSession.get()));
                roomData.put("status", activeSession.get().getStatus().name());
            } else {
                roomData.put("currentSession", null);
                roomData.put("status", "AVAILABLE");
            }
            chambers.add(roomData);
        }

        return ResponseEntity.ok(ApiResponse.success(chambers));
    }
}
