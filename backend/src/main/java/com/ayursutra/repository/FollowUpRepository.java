package com.ayursutra.repository;

import com.ayursutra.entity.FollowUp;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Repository
public interface FollowUpRepository extends JpaRepository<FollowUp, Long>, JpaSpecificationExecutor<FollowUp> {

    @EntityGraph(attributePaths = {"patient", "physician"})
    List<FollowUp> findAll(Specification<FollowUp> spec, Sort sort);

    /**
     * Queries follow-ups using dynamic Criteria predicates to avoid untyped NULL parameters in PostgreSQL.
     */
    default List<FollowUp> findFollowUps(FollowUp.FollowUpStatus status, LocalDate date, Long patientId) {
        Specification<FollowUp> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (status != null) {
                predicates.add(cb.equal(root.get("status"), status));
            }
            if (date != null) {
                predicates.add(cb.equal(root.get("scheduledDate"), date));
            }
            if (patientId != null) {
                predicates.add(cb.equal(root.get("patient").get("id"), patientId));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        return findAll(spec, Sort.by(Sort.Order.asc("scheduledDate")));
    }

    long countByStatusAndScheduledDate(FollowUp.FollowUpStatus status, LocalDate scheduledDate);

    long countByScheduledDate(LocalDate scheduledDate);
}
