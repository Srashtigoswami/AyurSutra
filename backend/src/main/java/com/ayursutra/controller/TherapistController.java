package com.ayursutra.controller;

import com.ayursutra.dto.ApiResponse;
import com.ayursutra.dto.TherapistResponse;
import com.ayursutra.service.TherapistService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/therapists")
public class TherapistController {

    private final TherapistService therapistService;

    public TherapistController(TherapistService therapistService) {
        this.therapistService = therapistService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<TherapistResponse>>> getAllTherapists(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<TherapistResponse> therapists = therapistService.getAllTherapists(date);
        return ResponseEntity.ok(ApiResponse.success(therapists));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TherapistResponse>> getTherapistById(
            @PathVariable Long id,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        TherapistResponse therapist = therapistService.getTherapistById(id, date);
        return ResponseEntity.ok(ApiResponse.success(therapist));
    }
}
