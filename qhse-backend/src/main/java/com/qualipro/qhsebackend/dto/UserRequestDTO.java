package com.qualipro.qhsebackend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * DTO used when creating a new user via POST /api/users.
 * Validates input before it reaches the service layer.
 */
@Data
public class UserRequestDTO {

    @NotBlank(message = "Last name (nom) is required")
    private String nom;

    @NotBlank(message = "First name (prenom) is required")
    private String prenom;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    /** Default role is WORKER; allowed values: ADMIN, MANAGER, WORKER */
    private String role = "WORKER";
}
