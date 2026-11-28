package com.ayursutra.controller;

import com.ayursutra.dto.ApiResponse;
import com.ayursutra.dto.AssessmentRequest;
import com.ayursutra.dto.AssessmentResponse;
import com.ayursutra.security.UserPrincipal;
import com.ayursutra.service.AssessmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assessments")
public class AssessmentController {

    private final AssessmentService assessmentService;

    public AssessmentController(AssessmentService assessmentService) {
        this.assessmentService = assessmentService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<AssessmentResponse>> createAssessment(
            @Valid @RequestBody AssessmentRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Long physicianId = userPrincipal != null ? userPrincipal.getId() : 1L;
        AssessmentResponse created = assessmentService.createAssessment(request, physicianId);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(created, "Clinical assessment recorded successfully"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<AssessmentResponse>> getAssessmentById(@PathVariable Long id) {
        AssessmentResponse assessment = assessmentService.getAssessmentById(id);
        return ResponseEntity.ok(ApiResponse.success(assessment));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<AssessmentResponse>>> getAssessmentsByPatient(
            @RequestParam(required = false) Long patientId) {
        if (patientId == null) {
            return ResponseEntity.badRequest().body(ApiResponse.error("patientId parameter is required"));
        }
        List<AssessmentResponse> list = assessmentService.getAssessmentsByPatient(patientId);
        return ResponseEntity.ok(ApiResponse.success(list));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<AssessmentResponse>> updateAssessment(
            @PathVariable Long id,
            @Valid @RequestBody AssessmentRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Long physicianId = userPrincipal != null ? userPrincipal.getId() : 1L;
        AssessmentResponse updated = assessmentService.updateAssessment(id, request, physicianId);
        return ResponseEntity.ok(ApiResponse.success(updated, "Assessment updated successfully"));
    }

    @PatchMapping("/{id}/sign")
    public ResponseEntity<ApiResponse<AssessmentResponse>> signAssessment(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Long physicianId = userPrincipal != null ? userPrincipal.getId() : 1L;
        AssessmentResponse signed = assessmentService.signAssessment(id, physicianId);
        return ResponseEntity.ok(ApiResponse.success(signed, "Assessment digitally signed and locked"));
    }
}
