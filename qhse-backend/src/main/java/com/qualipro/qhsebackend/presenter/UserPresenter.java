package com.qualipro.qhsebackend.presenter;

import com.qualipro.qhsebackend.dto.UserRequestDTO;
import com.qualipro.qhsebackend.dto.UserResponseDTO;
import com.qualipro.qhsebackend.model.entity.User;
import com.qualipro.qhsebackend.model.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Presenter (Service) layer for User operations.
 * Contains all business logic related to users.
 * Controllers delegate to this class; this class delegates to UserRepository.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class UserPresenter {

    private final UserRepository userRepository;

    /**
     * Create a new user after validating that the email is not already taken.
     * NOTE: In production, hash the password with BCrypt before saving.
     *
     * @param dto request payload
     * @return saved user as a response DTO
     */
    public UserResponseDTO createUser(UserRequestDTO dto) {
        // Guard: reject duplicate emails
        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException("Email already registered: " + dto.getEmail());
        }

        // Build entity from DTO
        // TODO (production): replace plain-text password with BCryptPasswordEncoder
        User user = User.builder()
                .nom(dto.getNom())
                .prenom(dto.getPrenom())
                .email(dto.getEmail())
                .password(dto.getPassword()) // store hashed password in production
                .role(dto.getRole() != null ? dto.getRole() : "WORKER")
                .build();

        User saved = userRepository.save(user);
        log.info("User created: {} ({})", saved.getEmail(), saved.getId());
        return toResponseDTO(saved);
    }

    /**
     * Find a user by their email address.
     *
     * @param email the user's email
     * @return Optional containing UserResponseDTO if found
     */
    public Optional<UserResponseDTO> getUserByEmail(String email) {
        return userRepository.findByEmail(email).map(this::toResponseDTO);
    }

    /**
     * Return all users in the system.
     *
     * @return list of UserResponseDTOs
     */
    public List<UserResponseDTO> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    /**
     * Map a User entity to a UserResponseDTO (excludes password).
     */
    private UserResponseDTO toResponseDTO(User user) {
        return UserResponseDTO.builder()
                .id(user.getId())
                .nom(user.getNom())
                .prenom(user.getPrenom())
                .email(user.getEmail())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
