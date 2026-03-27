package com.qualipro.qhsebackend.view;

import com.qualipro.qhsebackend.dto.FormRequestDTO;
import com.qualipro.qhsebackend.model.entity.Form;
import com.qualipro.qhsebackend.presenter.FormPresenter;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller (View layer) for Form CRUD endpoints.
 * Delegates all logic to FormPresenter.
 *
 * Base path: /api/forms
 */
@RestController
@RequestMapping("/api/forms")
@RequiredArgsConstructor
public class FormController {

    private final FormPresenter formPresenter;

    /**
     * GET /api/forms
     * Returns all forms; supports optional filters:
     *   ?userId=xxx  — filter by user
     *   ?type=xxx    — filter by type (e.g. INCIDENT)
     *   ?status=xxx  — filter by status (e.g. DRAFT)
     */
    @GetMapping
    public ResponseEntity<List<Form>> getForms(
            @RequestParam(required = false) String userId,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String status) {

        if (userId != null)  return ResponseEntity.ok(formPresenter.getFormsByUserId(userId));
        if (type   != null)  return ResponseEntity.ok(formPresenter.getFormsByType(type));
        if (status != null)  return ResponseEntity.ok(formPresenter.getFormsByStatus(status));
        return ResponseEntity.ok(formPresenter.getAllForms());
    }

    /**
     * GET /api/forms/{id}
     * Retrieve a single form by its ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Form> getFormById(@PathVariable String id) {
        return formPresenter.getFormById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * POST /api/forms
     * Create a new QHSE form.
     */
    @PostMapping
    public ResponseEntity<?> createForm(@Valid @RequestBody FormRequestDTO dto) {
        try {
            Form created = formPresenter.createForm(dto);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    /**
     * PUT /api/forms/{id}
     * Update an existing form (partial update – only non-null fields are changed).
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateForm(@PathVariable String id,
                                        @RequestBody FormRequestDTO dto) {
        return formPresenter.updateForm(id, dto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * DELETE /api/forms/{id}
     * Delete a form by ID.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteForm(@PathVariable String id) {
        boolean deleted = formPresenter.deleteForm(id);
        return deleted
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }
}
