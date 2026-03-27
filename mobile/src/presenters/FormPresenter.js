/**
 * FormPresenter.js – Frontend Presenter for form management.
 *
 * MVP role: PRESENTER
 * Wraps FormService with any client-side business logic.
 * HomeScreen and FormDetailScreen delegate to this presenter.
 */
import { FormService } from '../services/ApiService';

const FormPresenter = {
  /** Fetch all forms (optionally filtered by userId, type, status). */
  getAllForms: (params = {}) => FormService.getAllForms(params),

  /** Fetch a single form by its ID. */
  getFormById: (id) => FormService.getFormById(id),

  /**
   * Create a new form.
   * @param {object} payload - { type, userId, data, status }
   */
  createForm: (payload) => FormService.createForm(payload),

  /**
   * Update a form (partial update).
   * @param {string} id - form ID
   * @param {object} updates - fields to update
   */
  updateForm: (id, updates) => FormService.updateForm(id, updates),

  /**
   * Delete a form by ID.
   * @param {string} id
   */
  deleteForm: (id) => FormService.deleteForm(id),
};

export default FormPresenter;
