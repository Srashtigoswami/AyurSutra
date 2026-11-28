package com.ayursutra.controller;

import com.ayursutra.dto.ApiResponse;
import com.ayursutra.dto.PlanStatusUpdateRequest;
import com.ayursutra.dto.TreatmentPlanRequest;
import com.ayursutra.dto.TreatmentPlanResponse;
import com.ayursutra.security.UserPrincipal;
import com.ayursutra.service.TreatmentPlanService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/treatment-plans")
public class TreatmentPlanController {

    private final TreatmentPlanService treatmentPlanService;

    public TreatmentPlanController(TreatmentPlanService treatmentPlanService) {
        this.treatmentPlanService = treatmentPlanService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<TreatmentPlanResponse>> createPlan(
            @Valid @RequestBody TreatmentPlanRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Long physicianId = userPrincipal != null ? userPrincipal.getId() : 1L;
        TreatmentPlanResponse created = treatmentPlanService.createPlan(request, physicianId);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(created, "Treatment plan created successfully"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TreatmentPlanResponse>> getPlanById(@PathVariable Long id) {
        TreatmentPlanResponse plan = treatmentPlanService.getPlanById(id);
        return ResponseEntity.ok(ApiResponse.success(plan));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<TreatmentPlanResponse>>> getPlansByPatient(
            @RequestParam(required = false) Long patientId) {
        if (patientId == null) {
            return ResponseEntity.badRequest().body(ApiResponse.error("patientId parameter is required"));
        }
        List<TreatmentPlanResponse> list = treatmentPlanService.getPlansByPatient(patientId);
        return ResponseEntity.ok(ApiResponse.success(list));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<TreatmentPlanResponse>> updatePlan(
            @PathVariable Long id,
            @Valid @RequestBody TreatmentPlanRequest request) {
        TreatmentPlanResponse updated = treatmentPlanService.updatePlan(id, request);
        return ResponseEntity.ok(ApiResponse.success(updated, "Treatment plan updated successfully"));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<TreatmentPlanResponse>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody PlanStatusUpdateRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Long actingUserId = userPrincipal != null ? userPrincipal.getId() : 1L;
        TreatmentPlanResponse updated = treatmentPlanService.updateStatus(id, request, actingUserId);
        return ResponseEntity.ok(ApiResponse.success(updated, "Plan status updated successfully"));
    }
}
