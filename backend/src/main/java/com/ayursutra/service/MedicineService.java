package com.ayursutra.service;

import com.ayursutra.dto.MedicineRequest;
import com.ayursutra.dto.MedicineResponse;
import com.ayursutra.dto.StockTransactionRequest;
import com.ayursutra.dto.StockTransactionResponse;
import com.ayursutra.entity.Medicine;
import com.ayursutra.entity.MedicineTransaction;
import com.ayursutra.entity.User;
import com.ayursutra.exception.ResourceNotFoundException;
import com.ayursutra.repository.MedicineRepository;
import com.ayursutra.repository.MedicineTransactionRepository;
import com.ayursutra.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MedicineService {

    private final MedicineRepository medicineRepository;
    private final MedicineTransactionRepository transactionRepository;
    private final UserRepository userRepository;

    public MedicineService(MedicineRepository medicineRepository,
                           MedicineTransactionRepository transactionRepository,
                           UserRepository userRepository) {
        this.medicineRepository = medicineRepository;
        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public MedicineResponse createMedicine(MedicineRequest request) {
        Medicine medicine = new Medicine();
        mapRequestToEntity(request, medicine);
        Medicine saved = medicineRepository.save(medicine);
        return MedicineResponse.fromEntity(saved);
    }

    @Transactional(readOnly = true)
    public Page<MedicineResponse> getAllMedicines(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("name").ascending());
        Page<Medicine> pageResult;
        if (query != null && !query.trim().isEmpty()) {
            pageResult = medicineRepository.searchMedicines(query.trim(), pageable);
        } else {
            pageResult = medicineRepository.findAll(pageable);
        }
        return pageResult.map(MedicineResponse::fromEntity);
    }

    @Transactional(readOnly = true)
    public MedicineResponse getMedicineById(Long id) {
        Medicine medicine = medicineRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Medicine not found with id: " + id));
        return MedicineResponse.fromEntity(medicine);
    }

    @Transactional
    public MedicineResponse updateMedicine(Long id, MedicineRequest request) {
        Medicine medicine = medicineRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Medicine not found with id: " + id));
        mapRequestToEntity(request, medicine);
        Medicine updated = medicineRepository.save(medicine);
        return MedicineResponse.fromEntity(updated);
    }

    @Transactional
    public StockTransactionResponse recordTransaction(Long medicineId, StockTransactionRequest request, Long userId) {
        Medicine medicine = medicineRepository.findById(medicineId)
                .orElseThrow(() -> new ResourceNotFoundException("Medicine not found with id: " + medicineId));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        BigDecimal currentStock = medicine.getStockQuantity() != null ? medicine.getStockQuantity() : BigDecimal.ZERO;
        BigDecimal transactionQty = request.getQuantity();

        if (request.getTransactionType() == MedicineTransaction.TransactionType.DEDUCTION) {
            if (currentStock.compareTo(transactionQty) < 0) {
                throw new IllegalArgumentException(
                        String.format("Insufficient dispensary inventory. Available: %s %s, requested: %s %s",
                                currentStock, medicine.getUnit(), transactionQty, medicine.getUnit())
                );
            }
            medicine.setStockQuantity(currentStock.subtract(transactionQty));
        } else {
            medicine.setStockQuantity(currentStock.add(transactionQty));
        }

        medicineRepository.save(medicine);

        MedicineTransaction tx = new MedicineTransaction();
        tx.setMedicine(medicine);
        tx.setTransactionType(request.getTransactionType());
        tx.setQuantity(transactionQty);
        tx.setReason(request.getReason());
        tx.setPerformedBy(user);

        MedicineTransaction savedTx = transactionRepository.save(tx);
        return StockTransactionResponse.fromEntity(savedTx);
    }

    @Transactional(readOnly = true)
    public List<MedicineResponse> getLowStockMedicines() {
        return medicineRepository.findLowStockMedicines().stream()
                .map(MedicineResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<MedicineResponse> getExpiringMedicines() {
        LocalDate threshold = LocalDate.now().plusDays(90);
        return medicineRepository.findExpiringMedicines(threshold).stream()
                .map(MedicineResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public long getLowStockCount() {
        return medicineRepository.countLowStock();
    }

    private void mapRequestToEntity(MedicineRequest request, Medicine medicine) {
        medicine.setName(request.getName().trim());
        medicine.setCategory(request.getCategory());
        medicine.setDescription(request.getDescription());
        medicine.setSubtext(request.getSubtext());
        medicine.setBatchNumber(request.getBatchNumber());
        medicine.setUnit(request.getUnit().trim());
        medicine.setStockQuantity(request.getStockQuantity());
        medicine.setReorderLevel(request.getReorderLevel() != null ? request.getReorderLevel() : BigDecimal.valueOf(10));
        medicine.setDailyBurnRate(request.getDailyBurnRate());
        medicine.setExpiryDate(request.getExpiryDate());
        medicine.setSupplierName(request.getSupplierName());
        if (request.getLotStatus() != null) {
            medicine.setLotStatus(request.getLotStatus());
        }
    }
}
