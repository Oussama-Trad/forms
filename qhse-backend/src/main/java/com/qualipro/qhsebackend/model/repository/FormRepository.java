package com.qualipro.qhsebackend.model.repository;

import com.qualipro.qhsebackend.model.entity.Form;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * MongoDB repository for Form documents.
 */
@Repository
public interface FormRepository extends MongoRepository<Form, String> {

    /**
     * Retrieve all forms submitted by a specific user.
     *
     * @param userId the ID of the user
     * @return list of forms belonging to the user
     */
    List<Form> findByUserId(String userId);

    /**
     * Retrieve all forms of a given type (e.g., INCIDENT, AUDIT).
     *
     * @param type form type string
     * @return list of matching forms
     */
    List<Form> findByType(String type);

    /**
     * Retrieve all forms with a given status (e.g., DRAFT, APPROVED).
     *
     * @param status form status string
     * @return list of matching forms
     */
    List<Form> findByStatus(String status);
}
