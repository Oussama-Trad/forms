const { MongoClient, ObjectId } = require('mongodb');

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB!");
    
    const db = client.db("qhse_db");
    
    // Collections
    const users = db.collection("users");
    const forms = db.collection("forms");
    const audios = db.collection("audios");

    // Drop collections if they exist
    try { await users.drop(); } catch(e) {}
    try { await forms.drop(); } catch(e) {}
    try { await audios.drop(); } catch(e) {}
    
    // Insert Users
    const now = new Date();
    await users.insertMany([
      { _id: new ObjectId("65f1000000000000000000a1"), nom: "Admin", prenom: "System", email: "admin@qualipro.com", password: "admin123", role: "ADMIN", createdAt: now },
      { _id: new ObjectId("65f1000000000000000000a2"), nom: "Dupont", prenom: "Jean", email: "jean.dupont@qualipro.com", password: "password123", role: "MANAGER", createdAt: now },
      { _id: new ObjectId("65f1000000000000000000a3"), nom: "Martin", prenom: "Sophie", email: "sophie.martin@qualipro.com", password: "password123", role: "WORKER", createdAt: now }
    ]);
    console.log("Inserted users");

    // Audios
    await audios.insertMany([
      { _id: new ObjectId("65f1000000000000000000b1"), filePath: "uploads/audio/sample_incident_report.m4a", userId: "65f1000000000000000000a3", transcription: "Incident report: Worker slipped...", status: "COMPLETED", uploadDate: now, processingTime: 2340 },
      { _id: new ObjectId("65f1000000000000000000b2"), filePath: "uploads/audio/audit_report_q1.m4a", userId: "65f1000000000000000000a2", transcription: "Quarterly audit report...", status: "COMPLETED", uploadDate: now, processingTime: 1890 }
    ]);
    console.log("Inserted audios");

    // Forms
    await forms.insertMany([
      { _id: new ObjectId("65f1000000000000000000c1"), type: "INCIDENT", userId: "65f1000000000000000000a3", audioId: "65f1000000000000000000b1", data: { formType: "INCIDENT", date: now.toISOString(), location: "Site A", severity: "MODERATE", description: "Worker slipped", reporter: "Sophie", actionTaken: "First aid" }, status: "PENDING_REVIEW", createdAt: now, updatedAt: now },
      { _id: new ObjectId("65f1000000000000000000c2"), type: "AUDIT", userId: "65f1000000000000000000a2", audioId: "65f1000000000000000000b2", data: { formType: "AUDIT", location: "Site B", quarter: "Q1-2026", result: "PASS_WITH_REMARKS" }, status: "APPROVED", createdAt: now, updatedAt: now }
    ]);
    console.log("Inserted forms");

    // Indexes
    await users.createIndex({ email: 1 }, { unique: true });
    console.log("Database strictly initialized. You can now close this script.");
  } finally {
    await client.close();
  }
}
run().catch(console.dir);
