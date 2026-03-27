package com.qualipro.qhsebackend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO returned to clients for user data.
 * Intentionally omits the password field for security.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponseDTO {

    private String id;
    private String nom;
    private String prenom;
    private String email;
    private String role;
    private LocalDateTime createdAt;
}
