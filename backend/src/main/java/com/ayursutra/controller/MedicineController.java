package com.ayursutra.controller;

import com.ayursutra.dto.ApiResponse;
import com.ayursutra.dto.MedicineRequest;
import com.ayursutra.dto.MedicineResponse;
import com.ayursutra.dto.StockTransactionRequest;
import com.ayursutra.dto.StockTransactionResponse;
import com.ayursutra.security.UserPrincipal;
import com.ayursutra.service.MedicineService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medicines")
public class MedicineController {

    private final MedicineService medicineService;

    public MedicineController(MedicineService medicineService) {
        this.medicineService = medicineService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<MedicineResponse>>> getAllMedicines(
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<MedicineResponse> medicines = medicineService.getAllMedicines(q, page, size);
        return ResponseEntity.ok(ApiResponse.success(medicines));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<MedicineResponse>> getMedicineById(@PathVariable Long id) {
        MedicineResponse medicine = medicineService.getMedicineById(id);
        return ResponseEntity.ok(ApiResponse.success(medicine));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<MedicineResponse>> createMedicine(@Valid @RequestBody MedicineRequest request) {
        MedicineResponse created = medicineService.createMedicine(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(created, "Medicine registered successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<MedicineResponse>> updateMedicine(
            @PathVariable Long id,
            @Valid @RequestBody MedicineRequest request) {
        MedicineResponse updated = medicineService.updateMedicine(id, request);
        return ResponseEntity.ok(ApiResponse.success(updated, "Medicine updated successfully"));
    }

    @PostMapping("/{id}/transactions")
    public ResponseEntity<ApiResponse<StockTransactionResponse>> recordTransaction(
            @PathVariable Long id,
            @Valid @RequestBody StockTransactionRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Long userId = userPrincipal != null ? userPrincipal.getId() : 1L;
        StockTransactionResponse tx = medicineService.recordTransaction(id, request, userId);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(tx, "Dispensary stock movement recorded successfully"));
    }

    @GetMapping("/low-stock")
    public ResponseEntity<ApiResponse<List<MedicineResponse>>> getLowStockMedicines() {
        List<MedicineResponse> list = medicineService.getLowStockMedicines();
        return ResponseEntity.ok(ApiResponse.success(list));
    }

    @GetMapping("/expiring")
    public ResponseEntity<ApiResponse<List<MedicineResponse>>> getExpiringMedicines() {
        List<MedicineResponse> list = medicineService.getExpiringMedicines();
        return ResponseEntity.ok(ApiResponse.success(list));
    }
}
