package com.ayursutra.controller;

import com.ayursutra.dto.ApiResponse;
import com.ayursutra.dto.SessionRequest;
import com.ayursutra.dto.SessionResponse;
import com.ayursutra.dto.SessionStatusUpdateRequest;
import com.ayursutra.service.SchedulingService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/sessions")
public class TherapySessionController {

    private final SchedulingService schedulingService;

    public TherapySessionController(SchedulingService schedulingService) {
        this.schedulingService = schedulingService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<SessionResponse>> scheduleSession(@Valid @RequestBody SessionRequest request) {
        SessionResponse session = schedulingService.scheduleSession(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(session, "Therapy session scheduled successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<SessionResponse>>> getSessions(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) Long roomId,
            @RequestParam(required = false) Long therapistId) {
        List<SessionResponse> sessions = schedulingService.getSessions(date, roomId, therapistId);
        return ResponseEntity.ok(ApiResponse.success(sessions));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<SessionResponse>> getSessionById(@PathVariable Long id) {
        SessionResponse session = schedulingService.getSessionById(id);
        return ResponseEntity.ok(ApiResponse.success(session));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<SessionResponse>> updateSessionStatus(
            @PathVariable Long id,
            @Valid @RequestBody SessionStatusUpdateRequest request) {
        SessionResponse updated = schedulingService.updateSessionStatus(id, request);
        return ResponseEntity.ok(ApiResponse.success(updated, "Session status updated"));
    }
}
