package com.ayursutra.repository;

import com.ayursutra.entity.Medicine;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface MedicineRepository extends JpaRepository<Medicine, Long> {

    @Query("SELECT m FROM Medicine m WHERE " +
           "LOWER(m.name) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(m.batchNumber) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(m.category) LIKE LOWER(CONCAT('%', :query, '%'))")
    Page<Medicine> searchMedicines(@Param("query") String query, Pageable pageable);

    @Query("SELECT m FROM Medicine m WHERE m.stockQuantity <= m.reorderLevel")
    List<Medicine> findLowStockMedicines();

    @Query("SELECT m FROM Medicine m WHERE m.expiryDate IS NOT NULL AND m.expiryDate <= :expiryThreshold ORDER BY m.expiryDate ASC")
    List<Medicine> findExpiringMedicines(@Param("expiryThreshold") LocalDate expiryThreshold);

    @Query("SELECT COUNT(m) FROM Medicine m WHERE m.stockQuantity <= m.reorderLevel")
    long countLowStock();
}
