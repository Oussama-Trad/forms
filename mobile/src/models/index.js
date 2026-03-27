/**
 * models/index.js – Domain model definitions for the QHSE mobile app.
 *
 * These are plain JS objects / factory functions (no ORM),
 * used to shape data consistently across the application.
 */

// ── User model ────────────────────────────────────────────────────────────────
export const createUser = ({
  id = null, nom = '', prenom = '', email = '', role = 'WORKER', createdAt = null
} = {}) => ({ id, nom, prenom, email, role, createdAt });

// ── Form model ────────────────────────────────────────────────────────────────
export const createForm = ({
  id = null, type = '', userId = '', audioId = null,
  data = {}, status = 'DRAFT', createdAt = null, updatedAt = null
} = {}) => ({ id, type, userId, audioId, data, status, createdAt, updatedAt });

// ── Audio model ───────────────────────────────────────────────────────────────
export const createAudio = ({
  id = null, filePath = '', userId = '', transcription = '',
  status = 'UPLOADED', uploadDate = null, processingTime = null, generatedFormId = null
} = {}) => ({ id, filePath, userId, transcription, status, uploadDate, processingTime, generatedFormId });

// ── Form types (enum-like) ────────────────────────────────────────────────────
export const FORM_TYPES   = ['INCIDENT', 'AUDIT', 'INSPECTION', 'RISK_ASSESSMENT'];
export const FORM_STATUSES = ['DRAFT', 'PENDING_REVIEW', 'APPROVED', 'REJECTED'];
export const USER_ROLES    = ['ADMIN', 'MANAGER', 'WORKER'];
