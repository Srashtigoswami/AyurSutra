package com.ayursutra.controller;

import com.ayursutra.dto.AssessmentRequest;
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
class AssessmentControllerTest {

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
        patient.setPatientId("AYS-T" + (System.nanoTime() % 100000000L));
        patient.setFirstName("Arun");
        patient.setLastName("Menon");
        patient.setDateOfBirth(LocalDate.of(1980, 5, 20));
        patient.setGender(Patient.Gender.MALE);
        patient.setPhone("9876543210");
        Patient savedPatient = patientRepository.save(patient);
        testPatientId = savedPatient.getId();
    }

    @Test
    void createAssessment_withValidData_shouldReturn201() throws Exception {
        AssessmentRequest request = new AssessmentRequest();
        request.setPatientId(testPatientId);
        request.setPrakriti("Vata-Pitta");
        request.setVikriti("High Vata Aggravation");
        request.setVataScore(52);
        request.setPittaScore(34);
        request.setKaphaScore(14);
        request.setNadiGati("Mandooki-Sarpa Gati");
        request.setJihva("Saama Jihva");
        request.setAgniBala("Vishamagni");
        request.setAssessmentDate(LocalDate.now());

        mockMvc.perform(post("/api/assessments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.prakriti").value("Vata-Pitta"))
                .andExpect(jsonPath("$.data.vataScore").value(52));
    }

    @Test
    void getAssessmentsByPatient_shouldReturnList() throws Exception {
        AssessmentRequest request = new AssessmentRequest();
        request.setPatientId(testPatientId);
        request.setPrakriti("Kapha-Pitta");
        request.setAssessmentDate(LocalDate.now());

        mockMvc.perform(post("/api/assessments")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)));

        mockMvc.perform(get("/api/assessments?patientId=" + testPatientId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray());
    }

    @Test
    void signAssessment_shouldLockAndSign() throws Exception {
        AssessmentRequest request = new AssessmentRequest();
        request.setPatientId(testPatientId);
        request.setPrakriti("Vata-Pitta");
        request.setAssessmentDate(LocalDate.now());

        String createRes = mockMvc.perform(post("/api/assessments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andReturn().getResponse().getContentAsString();

        Long assessmentId = objectMapper.readTree(createRes).get("data").get("id").asLong();

        mockMvc.perform(patch("/api/assessments/" + assessmentId + "/sign"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.signed").value(true))
                .andExpect(jsonPath("$.data.signedAt").exists());
    }
}
