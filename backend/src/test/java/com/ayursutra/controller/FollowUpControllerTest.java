package com.ayursutra.controller;

import com.ayursutra.dto.FollowUpCompleteRequest;
import com.ayursutra.dto.FollowUpRequest;
import com.ayursutra.entity.Patient;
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

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@WithMockUser(username = "vaidya.ramdas", roles = {"PHYSICIAN"})
class FollowUpControllerTest {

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
        patient.setPatientId("AYS-F" + (System.nanoTime() % 100000000L));
        patient.setFirstName("Sunitha");
        patient.setLastName("Krishnan");
        patient.setDateOfBirth(LocalDate.of(1974, 9, 21));
        patient.setGender(Patient.Gender.FEMALE);
        patient.setPhone("9876543200");
        Patient saved = patientRepository.save(patient);
        testPatientId = saved.getId();
    }

    @Test
    void scheduleFollowUp_shouldReturn201() throws Exception {
        FollowUpRequest request = new FollowUpRequest();
        request.setPatientId(testPatientId);
        request.setScheduledDate(LocalDate.now().plusDays(3));
        request.setFollowUpType("IN_CLINIC");
        request.setFollowUpNumber("Follow-Up #1 of 3");
        request.setProtocol("14-Day Vata-Vyadhi Shodhana");
        request.setIndication("Gridhrasi");
        request.setVasBaseline(8.5);

        mockMvc.perform(post("/api/follow-ups")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.status").value("SCHEDULED"))
                .andExpect(jsonPath("$.data.vasBaseline").value(8.5));
    }

    @Test
    void completeFollowUp_shouldUpdateClinicalMetricsAndReturn200() throws Exception {
        FollowUpRequest request = new FollowUpRequest();
        request.setPatientId(testPatientId);
        request.setScheduledDate(LocalDate.now());
        request.setVasBaseline(8.0);

        String createRes = mockMvc.perform(post("/api/follow-ups")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andReturn().getResponse().getContentAsString();

        Long followUpId = objectMapper.readTree(createRes).get("data").get("id").asLong();

        FollowUpCompleteRequest completeReq = new FollowUpCompleteRequest();
        completeReq.setVasCurrent(1.5);
        completeReq.setReliefPercentage(85);
        completeReq.setSlrAngle("75° Bilateral");
        completeReq.setGaitStatus("Normal Stride Restored");
        completeReq.setAgniStatus("SAMA");
        completeReq.setSamsarjanaStep("Step 4 of 6: Transitioning to Yusha & Mamsa Rasa");
        completeReq.setOutcome("Marked reduction in sciatica radicular pain. Agni normalized.");

        mockMvc.perform(patch("/api/follow-ups/" + followUpId + "/complete")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(completeReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("COMPLETED"))
                .andExpect(jsonPath("$.data.vasCurrent").value(1.5))
                .andExpect(jsonPath("$.data.reliefPercentage").value(85))
                .andExpect(jsonPath("$.data.completedAt").exists());
    }

    @Test
    void getFollowUps_shouldReturnList() throws Exception {
        mockMvc.perform(get("/api/follow-ups?patientId=" + testPatientId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray());
    }
}
