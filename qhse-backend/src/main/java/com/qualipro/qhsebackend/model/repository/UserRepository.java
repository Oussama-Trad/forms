package com.qualipro.qhsebackend.model.repository;

import com.qualipro.qhsebackend.model.entity.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * MongoDB repository for User documents.
 * Extends MongoRepository to provide standard CRUD operations.
 */
@Repository
public interface UserRepository extends MongoRepository<User, String> {

    /**
     * Find a user by their email address.
     * Used for authentication and duplicate checks.
     *
     * @param email the user's email
     * @return Optional containing the User if found
     */
    Optional<User> findByEmail(String email);

    /**
     * Check whether an email address is already registered.
     * Faster than findByEmail when we only need a boolean result.
     *
     * @param email the email to check
     * @return true if a user with that email exists
     */
    boolean existsByEmail(String email);
}
