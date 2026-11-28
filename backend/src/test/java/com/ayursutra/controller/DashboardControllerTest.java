package com.ayursutra.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@WithMockUser(username = "admin", roles = {"ADMIN"})
class DashboardControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void getDashboardSummary_shouldReturnAllSummaryKPIs() throws Exception {
        mockMvc.perform(get("/api/dashboard/summary"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.totalPatients").isNumber())
                .andExpect(jsonPath("$.data.upcomingSessions").isNumber())
                .andExpect(jsonPath("$.data.completedSessions").isNumber())
                .andExpect(jsonPath("$.data.availableTherapists").isNumber())
                .andExpect(jsonPath("$.data.lowStockMedicines").isNumber())
                .andExpect(jsonPath("$.data.pendingFollowUps").isNumber());
    }

    @Test
    void getLiveChambers_shouldReturnChamberScheduleMatrix() throws Exception {
        mockMvc.perform(get("/api/dashboard/live-chambers"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray());
    }
}
