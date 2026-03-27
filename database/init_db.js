/**
 * QHSE Database Initialization Script
 * Run with: mongosh qhse_db init_db.js
 * Or:       mongosh --file init_db.js
 *
 * This script:
 *   1. Creates the qhse_db database (implicit on first insert)
 *   2. Creates the three collections
 *   3. Inserts sample data (3 users, 5 forms, 2 audios)
 */

// ── Switch to QHSE database ───────────────────────────────────────────────────
use('qhse_db');

// ── Drop existing collections (for clean re-init) ────────────────────────────
db.users.drop();
db.forms.drop();
db.audios.drop();

print("Collections dropped. Re-creating...");

// ═══════════════════════════════════════════════════════════════════════════════
// USERS
// ═══════════════════════════════════════════════════════════════════════════════
const now = new Date();

db.users.insertMany([
  {
    _id: ObjectId("65f1000000000000000000a1"),
    nom: "Admin",
    prenom: "System",
    email: "admin@qualipro.com",
    password: "admin123",           // NOTE: bcrypt in production
    role: "ADMIN",
    createdAt: now
  },
  {
    _id: ObjectId("65f1000000000000000000a2"),
    nom: "Dupont",
    prenom: "Jean",
    email: "jean.dupont@qualipro.com",
    password: "password123",
    role: "MANAGER",
    createdAt: now
  },
  {
    _id: ObjectId("65f1000000000000000000a3"),
    nom: "Martin",
    prenom: "Sophie",
    email: "sophie.martin@qualipro.com",
    password: "password123",
    role: "WORKER",
    createdAt: now
  }
]);

print(`Users inserted: ${db.users.countDocuments()}`);

// ═══════════════════════════════════════════════════════════════════════════════
// AUDIOS
// ═══════════════════════════════════════════════════════════════════════════════
db.audios.insertMany([
  {
    _id: ObjectId("65f1000000000000000000b1"),
    filePath: "uploads/audio/sample_incident_report.m4a",
    userId: "65f1000000000000000000a3",
    transcription: "Incident report: Worker slipped on wet floor at Site A near warehouse entrance. Severity moderate. First aid provided.",
    status: "COMPLETED",
    uploadDate: now,
    processingTime: NumberLong(2340)
  },
  {
    _id: ObjectId("65f1000000000000000000b2"),
    filePath: "uploads/audio/audit_report_q1.m4a",
    userId: "65f1000000000000000000a2",
    transcription: "Quarterly audit report for Site B. Fire extinguishers checked, emergency exits clear. Minor issues with PPE storage.",
    status: "COMPLETED",
    uploadDate: now,
    processingTime: NumberLong(1890)
  }
]);

print(`Audios inserted: ${db.audios.countDocuments()}`);

// ═══════════════════════════════════════════════════════════════════════════════
// FORMS
// ═══════════════════════════════════════════════════════════════════════════════
db.forms.insertMany([
  {
    _id: ObjectId("65f1000000000000000000c1"),
    type: "INCIDENT",
    userId: "65f1000000000000000000a3",
    audioId: "65f1000000000000000000b1",
    data: {
      formType: "INCIDENT",
      date: now.toISOString(),
      location: "Site A - Warehouse Entrance",
      severity: "MODERATE",
      description: "Worker slipped on wet floor",
      reporter: "Sophie Martin",
      actionTaken: "First aid provided, area cordoned off"
    },
    status: "PENDING_REVIEW",
    createdAt: now,
    updatedAt: now
  },
  {
    _id: ObjectId("65f1000000000000000000c2"),
    type: "AUDIT",
    userId: "65f1000000000000000000a2",
    audioId: "65f1000000000000000000b2",
    data: {
      formType: "AUDIT",
      date: now.toISOString(),
      location: "Site B",
      quarter: "Q1-2026",
      findings: "Minor PPE storage issues",
      inspector: "Jean Dupont",
      result: "PASS_WITH_REMARKS"
    },
    status: "APPROVED",
    createdAt: now,
    updatedAt: now
  },
  {
    _id: ObjectId("65f1000000000000000000c3"),
    type: "INSPECTION",
    userId: "65f1000000000000000000a2",
    audioId: null,
    data: {
      formType: "INSPECTION",
      date: now.toISOString(),
      location: "Site C - Production Floor",
      items: ["fire exits", "electrical panels", "machine guards"],
      status: "ALL_OK"
    },
    status: "APPROVED",
    createdAt: now,
    updatedAt: now
  },
  {
    _id: ObjectId("65f1000000000000000000c4"),
    type: "RISK_ASSESSMENT",
    userId: "65f1000000000000000000a1",
    audioId: null,
    data: {
      formType: "RISK_ASSESSMENT",
      date: now.toISOString(),
      activity: "Forklift operation",
      riskLevel: "HIGH",
      controls: ["training required", "speed limiters", "pedestrian zones"],
      reviewer: "Admin System"
    },
    status: "DRAFT",
    createdAt: now,
    updatedAt: now
  },
  {
    _id: ObjectId("65f1000000000000000000c5"),
    type: "INCIDENT",
    userId: "65f1000000000000000000a3",
    audioId: null,
    data: {
      formType: "INCIDENT",
      date: now.toISOString(),
      location: "Site A - Loading Dock",
      severity: "LOW",
      description: "Minor hand cut while handling packaging material",
      reporter: "Sophie Martin",
      actionTaken: "First aid applied, safety gloves distributed"
    },
    status: "DRAFT",
    createdAt: now,
    updatedAt: now
  }
]);

print(`Forms inserted: ${db.forms.countDocuments()}`);

// ── Create indexes ────────────────────────────────────────────────────────────
db.users.createIndex({ email: 1 }, { unique: true });
db.forms.createIndex({ userId: 1 });
db.forms.createIndex({ type: 1 });
db.forms.createIndex({ status: 1 });
db.audios.createIndex({ userId: 1 });
db.audios.createIndex({ status: 1 });

print("\n✅ QHSE database initialized successfully!");
print(`   Users:  ${db.users.countDocuments()}`);
print(`   Forms:  ${db.forms.countDocuments()}`);
print(`   Audios: ${db.audios.countDocuments()}`);
