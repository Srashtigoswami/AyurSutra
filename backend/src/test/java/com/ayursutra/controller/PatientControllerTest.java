package com.ayursutra.controller;

import com.ayursutra.dto.PatientRequest;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.security.test.context.support.WithMockUser;

import java.time.LocalDate;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@WithMockUser(username = "admin", roles = {"ADMIN"})
class PatientControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void healthCheck_shouldReturnOk() throws Exception {
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.status").value("UP"));
    }

    @Test
    void createPatient_withValidData_shouldReturn201() throws Exception {
        PatientRequest request = createValidPatientRequest("John", "Doe");

        mockMvc.perform(post("/api/patients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.firstName").value("John"))
                .andExpect(jsonPath("$.data.lastName").value("Doe"))
                .andExpect(jsonPath("$.data.patientId").exists());
    }

    @Test
    void createPatient_withMissingFields_shouldReturn400() throws Exception {
        PatientRequest request = new PatientRequest();

        mockMvc.perform(post("/api/patients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errors").exists());
    }

    @Test
    void getPatient_withInvalidId_shouldReturn404() throws Exception {
        mockMvc.perform(get("/api/patients/99999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.success").value(false));
    }

    @Test
    void getAllPatients_shouldReturnPaginatedResults() throws Exception {
        // Create a patient first
        PatientRequest request = createValidPatientRequest("Jane", "Smith");
        mockMvc.perform(post("/api/patients")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)));

        mockMvc.perform(get("/api/patients?page=0&size=10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content").isArray());
    }

    @Test
    void searchPatients_shouldReturnMatchingResults() throws Exception {
        PatientRequest request = createValidPatientRequest("Priya", "Sharma");
        mockMvc.perform(post("/api/patients")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)));

        mockMvc.perform(get("/api/patients/search?q=Priya"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content").isArray());
    }

    @Test
    void updatePatient_shouldUpdateAndReturn200() throws Exception {
        // Create a patient first
        PatientRequest createReq = createValidPatientRequest("Ravi", "Kumar");
        String createResult = mockMvc.perform(post("/api/patients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createReq)))
                .andReturn().getResponse().getContentAsString();

        Long id = objectMapper.readTree(createResult).get("data").get("id").asLong();

        // Update
        PatientRequest updateReq = createValidPatientRequest("Ravi", "Kumar Updated");
        mockMvc.perform(put("/api/patients/" + id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.lastName").value("Kumar Updated"));
    }

    @Test
    void deletePatient_shouldReturn200() throws Exception {
        PatientRequest request = createValidPatientRequest("Delete", "Me");
        String createResult = mockMvc.perform(post("/api/patients")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andReturn().getResponse().getContentAsString();

        Long id = objectMapper.readTree(createResult).get("data").get("id").asLong();

        mockMvc.perform(delete("/api/patients/" + id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        // Verify deleted
        mockMvc.perform(get("/api/patients/" + id))
                .andExpect(status().isNotFound());
    }

    private PatientRequest createValidPatientRequest(String firstName, String lastName) {
        PatientRequest request = new PatientRequest();
        request.setFirstName(firstName);
        request.setLastName(lastName);
        request.setDateOfBirth(LocalDate.of(1990, 1, 15));
        request.setGender("MALE");
        request.setPhone("9876543210");
        request.setEmail(firstName.toLowerCase() + "@test.com");
        request.setAddress("Test Address, City");
        request.setBloodGroup("B+");
        return request;
    }
}
