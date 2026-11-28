package com.ayursutra.controller;

import com.ayursutra.dto.PlanStatusUpdateRequest;
import com.ayursutra.dto.PlanTherapyRequest;
import com.ayursutra.dto.TreatmentPlanRequest;
import com.ayursutra.entity.Patient;
import com.ayursutra.entity.PlanTherapy;
import com.ayursutra.entity.TreatmentPlan;
import com.ayursutra.entity.User;
import com.ayursutra.repository.PatientRepository;
import com.ayursutra.repository.UserRepository;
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
import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@WithMockUser(username = "vaidya.ramdas", roles = {"PHYSICIAN"})
class TreatmentPlanControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private UserRepository userRepository;

    private Long testPatientId;

    @BeforeEach
    void setUp() {
        if (!userRepository.existsByUsername("vaidya.ramdas")) {
            User physician = new User();
            physician.setUsername("vaidya.ramdas");
            physician.setEmail("vaidya.ramdas@ayursutra.health");
            physician.setFullName("Dr. Vaidya K. Sreedhar");
            physician.setPasswordHash("hash123");
            physician.setRole(User.Role.PHYSICIAN);
            physician.setActive(true);
            userRepository.save(physician);
        }

        Patient patient = new Patient();
        patient.setPatientId("AYS-P" + (System.nanoTime() % 100000000L));
        patient.setFirstName("Meenakshi");
        patient.setLastName("Iyer");
        patient.setDateOfBirth(LocalDate.of(1985, 3, 15));
        patient.setGender(Patient.Gender.FEMALE);
        patient.setPhone("9876543211");
        Patient saved = patientRepository.save(patient);
        testPatientId = saved.getId();
    }

    @Test
    void createPlan_withTherapies_shouldReturn201() throws Exception {
        TreatmentPlanRequest request = new TreatmentPlanRequest();
        request.setPatientId(testPatientId);
        request.setDiagnosisSummary("Lumbar Radiculopathy Management");
        request.setNotes("14-Day Vata-Vyadhi Shodhana");

        PlanTherapyRequest t1 = new PlanTherapyRequest();
        t1.setTherapyType(PlanTherapy.TherapyType.ABHYANGA);
        t1.setKarmaPhase("PURVA_KARMA");
        t1.setDurationMinutes(60);
        t1.setFrequency("Daily Morning Protocol");

        PlanTherapyRequest t2 = new PlanTherapyRequest();
        t2.setTherapyType(PlanTherapy.TherapyType.BASTI);
        t2.setKarmaPhase("PRADHANA_KARMA");
        t2.setDurationMinutes(45);
        t2.setFrequency("Alternate Days");

        request.setTherapies(List.of(t1, t2));

        mockMvc.perform(post("/api/treatment-plans")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.planCode").exists())
                .andExpect(jsonPath("$.data.status").value("DRAFT"))
                .andExpect(jsonPath("$.data.therapies.length()").value(2));
    }

    @Test
    void approvePlan_asPhysician_shouldUpdateStatusAndSetApprovedAt() throws Exception {
        TreatmentPlanRequest request = new TreatmentPlanRequest();
        request.setPatientId(testPatientId);
        request.setDiagnosisSummary("Sciatica Regimen");

        String createRes = mockMvc.perform(post("/api/treatment-plans")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andReturn().getResponse().getContentAsString();

        Long planId = objectMapper.readTree(createRes).get("data").get("id").asLong();

        PlanStatusUpdateRequest updateReq = new PlanStatusUpdateRequest(TreatmentPlan.PlanStatus.APPROVED);

        mockMvc.perform(patch("/api/treatment-plans/" + planId + "/status")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("APPROVED"))
                .andExpect(jsonPath("$.data.approvedAt").exists());
    }

    @Test
    void getPlansByPatient_shouldReturnList() throws Exception {
        mockMvc.perform(get("/api/treatment-plans?patientId=" + testPatientId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray());
    }
}
