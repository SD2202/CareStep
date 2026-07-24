# CareStep Backend - Express & PostGIS REST API

This is the backend service for the CareStep Premium Healthcare Portal. It provides Node.js/Express REST APIs and integrates with PostgreSQL and the PostGIS spatial engine to calculate real-time neighborhood proximity distances.

---

## 🛠️ Tech Stack & Dependencies

- **Runtime**: Node.js
- **Framework**: Express (ES6 Modules)
- **Database**: PostgreSQL with PostGIS extension enabled
- **SQL driver**: `pg` (node-postgres pool client)
- **Tooling**: `dotenv`, `cors`, `nodemon`

---

## 🚀 Setup & Execution

### 1. Database Setup
Ensure you have a PostgreSQL server running locally, and install the **PostGIS extension**. Run the schema script to configure tables and geospatial indexes:

```bash
psql -U postgres -d carestep -f database/schema.sql
```

### 2. Configure Environment
Edit `.env` inside the `backend/` directory to configure your server port and database connection URI:

```ini
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/carestep
```

### 3. Install Dependencies & Run
From the `backend/` directory, install packages and start the development server:

```bash
# Install NPM packages
npm install

# Start in development mode (auto-reload with nodemon)
npm run dev

# Start in production mode
npm start
```

---

## 📡 API Routes

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `GET /api/doctors` | GET | Fetch approved doctors, sorted by proximity if `lat` & `lng` query params are passed |
| `POST /api/doctors/register` | POST | Register new doctor profile |
| `PUT /api/doctors/:id/approve` | PUT | Verification approval of doctor license (Admin) |
| `GET /api/caretakers` | GET | Fetch approved caretakers, sorted by proximity if `lat` & `lng` query params are passed |
| `POST /api/caretakers/register` | POST | Register new caretaker profile |
| `PUT /api/caretakers/:id/approve` | PUT | Verification approval of caretaker credentials (Admin) |
| `GET /api/bloodbank` | GET | Fetch blood repositories and inventory stock levels |
| `GET /api/bloodbank/donors` | GET | Search nearest eligible matching blood donors |
| `POST /api/bloodbank/request` | POST | Request emergency blood bag dispatch |
| `GET /api/sos` | GET | Get active emergency dispatches (Admin) |
| `POST /api/sos` | POST | Trigger emergency SOS GPS broadcast |
| `PUT /api/sos/:id/resolve` | PUT | Resolve active emergency dispatch (Admin) |
