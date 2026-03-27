package com.qualipro.qhsebackend.model.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

/**
 * User entity stored in the "users" MongoDB collection.
 * Represents an authenticated user of the QHSE application.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "users")
public class User {

    /** MongoDB document ID (auto-generated). */
    @Id
    private String id;

    /** User's last name. */
    private String nom;

    /** User's first name. */
    private String prenom;

    /** Unique email address used for authentication. */
    @Indexed(unique = true)
    private String email;

    /** Hashed password (bcrypt recommended in production). */
    private String password;

    /**
     * Role of the user:
     * ADMIN   - full access
     * MANAGER - manage forms
     * WORKER  - submit reports
     */
    @Builder.Default
    private String role = "WORKER";

    /** Timestamp when this user account was created. */
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
