package com.ayursutra.repository;

import com.ayursutra.entity.MedicineTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MedicineTransactionRepository extends JpaRepository<MedicineTransaction, Long> {

    @Query("SELECT t FROM MedicineTransaction t JOIN FETCH t.performedBy WHERE t.medicine.id = :medicineId ORDER BY t.transactionDate DESC")
    List<MedicineTransaction> findByMedicineIdWithUser(@Param("medicineId") Long medicineId);
}
