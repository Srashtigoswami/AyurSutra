package com.ayursutra.controller;

import com.ayursutra.dto.SessionRequest;
import com.ayursutra.entity.*;
import com.ayursutra.repository.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.time.LocalTime;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@WithMockUser(username = "desk.admissions", roles = {"RECEPTIONIST"})
class SchedulingControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TreatmentPlanRepository planRepository;

    @Autowired
    private PlanTherapyRepository planTherapyRepository;

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private TherapistRepository therapistRepository;

    private Long testPatientId;
    private Long testPlanId;
    private Long testPlanTherapyId;
    private Long testRoomId;
    private Long testTherapistId;

    @BeforeEach
    void setUp() {
        User physician = userRepository.findByUsername("vaidya.ramdas").orElseGet(() -> {
            User p = new User();
            p.setUsername("vaidya.ramdas");
            p.setEmail("vaidya.ramdas@ayursutra.health");
            p.setFullName("Dr. Vaidya K. Sreedhar");
            p.setPasswordHash("hash");
            p.setRole(User.Role.PHYSICIAN);
            p.setActive(true);
            return userRepository.save(p);
        });

        Patient patient = new Patient();
        patient.setPatientId("AYS-S" + (System.nanoTime() % 100000000L));
        patient.setFirstName("Vikram");
        patient.setLastName("Roy");
        patient.setDateOfBirth(LocalDate.of(1982, 8, 12));
        patient.setGender(Patient.Gender.MALE);
        patient.setPhone("9876543299");
        patient = patientRepository.save(patient);
        testPatientId = patient.getId();

        TreatmentPlan plan = new TreatmentPlan();
        plan.setPatient(patient);
        plan.setPhysician(physician);
        plan.setPlanCode("TX-TEST-" + (System.nanoTime() % 100000L));
        plan.setStatus(TreatmentPlan.PlanStatus.APPROVED);

        PlanTherapy therapy = new PlanTherapy();
        therapy.setTherapyType(PlanTherapy.TherapyType.ABHYANGA);
        therapy.setKarmaPhase("PURVA_KARMA");
        therapy.setDurationMinutes(60);
        plan.addTherapy(therapy);

        plan = planRepository.save(plan);
        testPlanId = plan.getId();
        testPlanTherapyId = plan.getTherapies().get(0).getId();

        Room room = roomRepository.findAll().stream().findFirst().orElseGet(() -> {
            Room r = new Room("Chamber Test Room", "PANCHAKARMA");
            return roomRepository.save(r);
        });
        testRoomId = room.getId();

        Therapist therapist = therapistRepository.findAll().stream().findFirst().orElseGet(() -> {
            Therapist t = new Therapist();
            t.setFullName("Suresh Nair");
            t.setSpecializations("Abhyanga");
            t.setMaxDailySessions(4);
            return therapistRepository.save(t);
        });
        testTherapistId = therapist.getId();
    }

    @Test
    void scheduleSession_withValidData_shouldReturn201() throws Exception {
        SessionRequest request = new SessionRequest();
        request.setTreatmentPlanId(testPlanId);
        request.setPlanTherapyId(testPlanTherapyId);
        request.setPatientId(testPatientId);
        request.setRoomId(testRoomId);
        request.setTherapistId(testTherapistId);
        request.setSessionDate(LocalDate.now().plusDays(1));
        request.setStartTime(LocalTime.of(8, 0));
        request.setEndTime(LocalTime.of(9, 0));

        mockMvc.perform(post("/api/sessions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.status").value("SCHEDULED"));
    }

    @Test
    void scheduleSession_withRoomConflict_shouldReturn409() throws Exception {
        LocalDate date = LocalDate.now().plusDays(2);
        LocalTime start = LocalTime.of(10, 0);
        LocalTime end = LocalTime.of(11, 0);

        // Schedule first session
        SessionRequest req1 = new SessionRequest();
        req1.setTreatmentPlanId(testPlanId);
        req1.setPlanTherapyId(testPlanTherapyId);
        req1.setPatientId(testPatientId);
        req1.setRoomId(testRoomId);
        req1.setTherapistId(testTherapistId);
        req1.setSessionDate(date);
        req1.setStartTime(start);
        req1.setEndTime(end);

        mockMvc.perform(post("/api/sessions")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(req1)));

        // Schedule conflicting session in same room
        SessionRequest req2 = new SessionRequest();
        req2.setTreatmentPlanId(testPlanId);
        req2.setPlanTherapyId(testPlanTherapyId);
        req2.setPatientId(testPatientId);
        req2.setRoomId(testRoomId);
        req2.setSessionDate(date);
        req2.setStartTime(LocalTime.of(10, 30));
        req2.setEndTime(LocalTime.of(11, 30));

        mockMvc.perform(post("/api/sessions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req2)))
                .andExpect(status().isConflict());
    }

    @Test
    void getRoomsAndTherapists_shouldReturnLists() throws Exception {
        mockMvc.perform(get("/api/rooms"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").isArray());

        mockMvc.perform(get("/api/therapists"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").isArray());
    }
}
