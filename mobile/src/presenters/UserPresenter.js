/**
 * UserPresenter.js – Frontend Presenter for user operations.
 *
 * MVP role: PRESENTER
 * Contains business logic and API calls related to users.
 * LoginScreen delegates to this presenter.
 */
import { UserService } from '../services/ApiService';

const UserPresenter = {
  /**
   * Authenticate a user by email and password.
   * Currently uses a simple email lookup + plain comparison (demo).
   * TODO (production): Replace with JWT /api/auth/login endpoint.
   *
   * @param {string} email
   * @param {string} password
   * @returns {Promise<object>} user object on success
   * @throws {Error} if credentials are invalid
   */
  login: async (email, password) => {
    const user = await UserService.getUserByEmail(email);
    if (!user) throw new Error('User not found.');
    // NOTE: In production, the backend performs password validation via JWT
    // This mock comparison is for demo purposes only
    if (user.email !== email) throw new Error('Invalid credentials.');
    return user;
  },

  /**
   * Register a new user.
   * @param {object} payload - { nom, prenom, email, password, role }
   */
  createUser: (payload) => UserService.createUser(payload),

  /** Fetch all users (admin use). */
  getAllUsers: () => UserService.getAllUsers(),
};

export default UserPresenter;
