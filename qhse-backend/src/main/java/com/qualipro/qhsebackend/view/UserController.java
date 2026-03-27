package com.qualipro.qhsebackend.view;

import com.qualipro.qhsebackend.dto.UserRequestDTO;
import com.qualipro.qhsebackend.dto.UserResponseDTO;
import com.qualipro.qhsebackend.presenter.UserPresenter;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller (View layer) for User endpoints.
 * Delegates all logic to UserPresenter.
 *
 * Base path: /api/users
 */
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserPresenter userPresenter;

    /**
     * GET /api/users
     * Returns all registered users (no passwords exposed).
     */
    @GetMapping
    public ResponseEntity<List<UserResponseDTO>> getAllUsers() {
        return ResponseEntity.ok(userPresenter.getAllUsers());
    }

    /**
     * GET /api/users/email?email=xxx@yyy.zzz
     * Lookup a user by their email address.
     */
    @GetMapping("/email")
    public ResponseEntity<UserResponseDTO> getUserByEmail(@RequestParam String email) {
        return userPresenter.getUserByEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * POST /api/users
     * Register a new user.
     * Returns 201 Created on success, 409 Conflict if email is already taken.
     */
    @PostMapping
    public ResponseEntity<?> createUser(@Valid @RequestBody UserRequestDTO dto) {
        try {
            UserResponseDTO created = userPresenter.createUser(dto);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
        }
    }
}
