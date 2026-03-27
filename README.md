# 🛡️ QHSE – Voice-Powered Safety Management System

> **Stack**: Spring Boot 3 · MongoDB · React Native (Expo) · GROQ AI (Whisper + LLaMA)

---

## 📁 Project Structure

```
Forms/
├── qhse-backend/           # Spring Boot REST API
│   └── src/main/java/com/qualipro/qhsebackend/
│       ├── view/           # Controllers (REST endpoints)
│       ├── presenter/      # Services (business logic)
│       ├── model/
│       │   ├── entity/     # MongoDB documents
│       │   └── repository/ # Spring Data repositories
│       ├── dto/            # Request / Response DTOs
│       └── config/         # CORS, Exception handler
├── mobile/                 # React Native (Expo) app
│   └── src/
│       ├── views/          # Screens
│       ├── presenters/     # Frontend presenters
│       ├── services/       # ApiService (axios)
│       ├── models/         # Domain model factories
│       └── navigation/     # React Navigation setup
├── database/
│   ├── init_db.js          # mongosh initialization script
│   ├── import_users.json   # Compass import – users
│   ├── import_forms.json   # Compass import – forms
│   └── import_audios.json  # Compass import – audios
├── QHSE_API.postman_collection.json
├── .env.example
└── .gitignore
```

---

## ⚙️ Prerequisites

| Tool | Version |
|------|---------|
| Java | 17+ |
| Maven | 3.8+ |
| MongoDB | 6.0+ |
| Node.js | 18+ |
| Expo CLI | latest |

---

## 🗄️ 1 — Start MongoDB

```bash
# Windows (if MongoDB is installed as a service)
net start MongoDB

# macOS / Linux
sudo systemctl start mongod

# Or run directly
mongod --dbpath /data/db
```

---

## 🔧 2 — Initialize the Database

### Option A — mongosh script (recommended)
```bash
cd Forms/database
mongosh --file init_db.js
```

### Option B — MongoDB Compass
1. Open Compass → connect to `mongodb://localhost:27017`
2. Create database **`qhse_db`**
3. Import each collection:
   - `users`  ← `import_users.json`
   - `forms`  ← `import_forms.json`
   - `audios` ← `import_audios.json`

---

## 🚀 3 — Run the Backend

```bash
cd Forms/qhse-backend

# Build and run
mvn spring-boot:run

# Or build the JAR first
mvn clean package -DskipTests
java -jar target/qhse-backend-0.0.1-SNAPSHOT.jar
```

The API will be available at: **http://localhost:8080**

### Verify it's running
```bash
curl http://localhost:8080/api/users
```

---

## 📱 4 — Run the Mobile App

```bash
cd Forms/mobile

# Install dependencies
npm install

# Start Expo dev server
npm start
# or
npx expo start
```

Then press:
- **`a`** — open on Android emulator
- **`i`** — open on iOS simulator
- Scan QR code with **Expo Go** on a real device

### Configure the API URL

Copy `.env.example` → `.env` inside `mobile/`:
```bash
# For Android emulator (maps to host machine localhost)
EXPO_PUBLIC_API_URL=http://10.0.2.2:8080

# For iOS simulator or real device on same WiFi
EXPO_PUBLIC_API_URL=http://192.168.x.x:8080
```

---

## 🧪 5 — Test with Postman

1. Open Postman → **Import** → select `QHSE_API.postman_collection.json`
2. The `BASE_URL` variable is pre-set to `http://localhost:8080`
3. Run requests in this order:
   - **Create User** → copy the returned `id` into `USER_ID` variable
   - **Get All Users**
   - **Create Form** → copy `id` into `FORM_ID`
   - **Upload Audio** (select a local `.m4a` or `.wav` file)

---

## 🤖 6 — Enable Real AI (GROQ)

The pipeline currently runs **mocked** Whisper + LLaMA calls.
To enable real AI:

1. Sign up at [console.groq.com](https://console.groq.com) and copy your API key.
2. Set the environment variable:
   ```bash
   export GROQ_API_KEY=your_real_key_here
   ```
3. In `AudioPresenter.java`, replace `mockWhisperTranscription()` with a real HTTP call:
   ```java
   // POST to groq.whisper.url with multipart audio bytes
   // Parse the JSON response: { "text": "..." }
   ```
4. Replace `mockLlamaExtraction()` with a real call to `groq.llama.url`.

---

## 🔑 Demo Credentials

| Email | Password | Role |
|-------|----------|------|
| admin@qualipro.com | admin123 | ADMIN |
| jean.dupont@qualipro.com | password123 | MANAGER |
| sophie.martin@qualipro.com | password123 | WORKER |

---

## 🌐 REST API Reference

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | All users |
| GET | `/api/users/email?email=` | User by email |
| POST | `/api/users` | Create user |

### Forms
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/forms` | All forms (filter: `userId`, `type`, `status`) |
| GET | `/api/forms/{id}` | Single form |
| POST | `/api/forms` | Create form |
| PUT | `/api/forms/{id}` | Update form |
| DELETE | `/api/forms/{id}` | Delete form |

### Audio
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/audio/upload` | Upload + process audio |
| GET | `/api/audio?userId=` | List audio records |

---

## 🏗️ Architecture (MVP Pattern)

```
[ React Native VIEW ]
        │  user events
        ▼
[ Frontend PRESENTER ]   ←────── ApiService (axios)
        │  HTTP calls                    │
        │                               ▼
        └──────────────►  [ Spring Boot VIEW (Controller) ]
                                    │
                          [ Spring Boot PRESENTER (Service) ]
                                    │
                          [ MongoDB REPOSITORY ]
                                    │
                             [ MongoDB Atlas / Local ]
```

---

## 📋 Form Types & Statuses

**Types**: `INCIDENT` · `AUDIT` · `INSPECTION` · `RISK_ASSESSMENT`

**Statuses**: `DRAFT` → `PENDING_REVIEW` → `APPROVED` / `REJECTED`

---

## 📦 Technologies

| Layer | Technology |
|-------|-----------|
| Backend | Spring Boot 3.2, Java 17, Lombok |
| Database | MongoDB 6, Spring Data MongoDB |
| Frontend | React Native 0.73, Expo 50 |
| HTTP Client | Axios |
| Navigation | React Navigation 6 |
| Audio | expo-av |
| AI (planned) | GROQ Whisper + LLaMA 3 |

---

*Generated by QualiPro Engineering — QHSE v1.0.0*
