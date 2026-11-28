package com.ayursutra.controller;

import com.ayursutra.dto.MedicineRequest;
import com.ayursutra.dto.StockTransactionRequest;
import com.ayursutra.entity.MedicineTransaction;
import com.ayursutra.entity.User;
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

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@WithMockUser(username = "admin", roles = {"ADMIN"})
class MedicineControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private UserRepository userRepository;

    @BeforeEach
    void setUp() {
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@test.local");
            admin.setFullName("Admin User");
            admin.setPasswordHash("pass");
            admin.setRole(User.Role.ADMIN);
            admin.setActive(true);
            userRepository.save(admin);
        }
    }

    @Test
    void createMedicine_shouldReturn201() throws Exception {
        MedicineRequest request = new MedicineRequest();
        request.setName("Sahacharadi Taila " + System.nanoTime());
        request.setCategory("TAILAS");
        request.setUnit("ml");
        request.setStockQuantity(BigDecimal.valueOf(1500));
        request.setReorderLevel(BigDecimal.valueOf(2000));
        request.setBatchNumber("SHT-2024-09");
        request.setExpiryDate(LocalDate.now().plusMonths(6));

        mockMvc.perform(post("/api/medicines")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.lowStock").value(true));
    }

    @Test
    void recordTransaction_deduction_andInsufficientStock() throws Exception {
        // Create medicine with stock 100
        MedicineRequest request = new MedicineRequest();
        request.setName("Mahanarayana Taila " + System.nanoTime());
        request.setUnit("ml");
        request.setStockQuantity(BigDecimal.valueOf(100));
        request.setReorderLevel(BigDecimal.valueOf(20));

        String createRes = mockMvc.perform(post("/api/medicines")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andReturn().getResponse().getContentAsString();

        Long medId = objectMapper.readTree(createRes).get("data").get("id").asLong();

        // 1. Deduct 30 -> Should succeed and leave 70
        StockTransactionRequest tx1 = new StockTransactionRequest(
                MedicineTransaction.TransactionType.DEDUCTION,
                BigDecimal.valueOf(30),
                "Prescribed for Abhyanga"
        );

        mockMvc.perform(post("/api/medicines/" + medId + "/transactions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(tx1)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true));

        // 2. Deduct 200 -> Exceeds 70 available, should fail with 400
        StockTransactionRequest tx2 = new StockTransactionRequest(
                MedicineTransaction.TransactionType.DEDUCTION,
                BigDecimal.valueOf(200),
                "Excess deduction"
        );

        mockMvc.perform(post("/api/medicines/" + medId + "/transactions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(tx2)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false));
    }
}
