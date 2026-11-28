package com.ayursutra.controller;

import com.ayursutra.dto.ApiResponse;
import com.ayursutra.dto.FollowUpCompleteRequest;
import com.ayursutra.dto.FollowUpRequest;
import com.ayursutra.dto.FollowUpResponse;
import com.ayursutra.entity.FollowUp;
import com.ayursutra.security.UserPrincipal;
import com.ayursutra.service.FollowUpService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/follow-ups")
public class FollowUpController {

    private final FollowUpService followUpService;

    public FollowUpController(FollowUpService followUpService) {
        this.followUpService = followUpService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<FollowUpResponse>> scheduleFollowUp(
            @Valid @RequestBody FollowUpRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Long physicianId = userPrincipal != null ? userPrincipal.getId() : 1L;
        FollowUpResponse response = followUpService.scheduleFollowUp(request, physicianId);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(response, "Follow-up consultation scheduled successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<FollowUpResponse>>> getFollowUps(
            @RequestParam(required = false) FollowUp.FollowUpStatus status,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) Long patientId) {
        List<FollowUpResponse> list = followUpService.getFollowUps(status, date, patientId);
        return ResponseEntity.ok(ApiResponse.success(list));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<FollowUpResponse>> getFollowUpById(@PathVariable Long id) {
        FollowUpResponse followUp = followUpService.getFollowUpById(id);
        return ResponseEntity.ok(ApiResponse.success(followUp));
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<ApiResponse<FollowUpResponse>> completeFollowUp(
            @PathVariable Long id,
            @Valid @RequestBody FollowUpCompleteRequest request) {
        FollowUpResponse completed = followUpService.completeFollowUp(id, request);
        return ResponseEntity.ok(ApiResponse.success(completed, "Follow-up review completed with clinical outcome logged"));
    }
}
