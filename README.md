# Archand S — Full-Stack Personal Portfolio Website

A personal portfolio web application engineered for **Archand S** (B.Tech in Artificial Intelligence & Quantum Technologies at Amrita Vishwa Vidyapeetham) to showcase cutting-edge machine learning projects, research publications, technical skills, and academic background.

---

## 🌟 Key Features

1. **Frontend**:
   - Modern, responsive AI/cyber-themed UI built with clean semantic HTML5, CSS3, and modern JavaScript.
   - Glassmorphic navigation bar with responsive mobile menu.
   - Dynamic Hero section with real-time stats (Projects, SCADA/PV datapoints modeled, Audio cycles classified, Journal publications).
   - Interactive profile card with academic timeline and core strengths.
   - Filterable skills matrix (Languages, Frameworks, AI/Deep Learning, Developer Tools).
   - Database-backed dynamic Projects showcase with category filtering, modal case study inspector, and CRUD project creation modal.
   - Academic Research spotlight featuring the submitted Elsevier journal article on Solar PV Fault Localization.
   - Interactive Contact Form with email validation and direct database storage.

2. **Backend**:
   - **Node.js** & **Express.js** RESTful API server.
   - Modular architecture separating database layer, API routes, and static assets.
   - Endpoints for projects (CRUD), contact message logging, publications, profile, and system statistics.

3. **Database Architecture**:
   - **Default Zero-Config**: Node.js built-in `node:sqlite` database with WAL mode for fast, self-contained persistence in `data/portfolio.db`.
   - **Production Schemas Included**:
     - **MySQL**: Full relational schema with JSON fields and index optimization (`database/mysql_schema.sql`).
     - **PostgreSQL**: Robust schema with JSONB data types (`database/postgres_schema.sql`).
     - **MongoDB**: Mongoose model schemas (`database/mongo_models.js`).

---

## 📁 Project Structure

```text
archand-portfolio/
├── data/
│   └── portfolio.db             # SQLite database (auto-generated & auto-seeded)
├── database/
│   ├── db.js                    # Built-in SQLite database engine & queries
│   ├── mysql_schema.sql         # Production MySQL DDL script
│   ├── postgres_schema.sql      # Production PostgreSQL DDL script
│   └── mongo_models.js          # MongoDB Mongoose schemas
├── public/
│   ├── index.html               # Semantic, accessible portfolio HTML
│   ├── styles.css               # Modern glassmorphism & responsive CSS
│   └── app.js                   # Client-side controller & REST API client
├── package.json                 # Project dependencies & scripts
├── server.js                    # Express.js REST server & API routes
└── README.md                    # Documentation & setup guide
```

---

## 🚀 Quick Start (Running Locally)

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher (Node v22+ or v24 recommended for zero-dependency SQLite)
- **npm**

### 2. Installation
Open terminal or PowerShell in this directory:
```bash
npm install
```

### 3. Start the Server
```bash
npm start
```
The server will boot on port `3000`:
- **Portfolio UI**: `http://localhost:3000`
- **Projects API**: `http://localhost:3000/api/projects`
- **Profile API**: `http://localhost:3000/api/profile`
- **Health Check**: `http://localhost:3000/api/health`

---

## 📡 REST API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/profile` | Returns full resume profile (bio, education, skills, contacts) |
| `GET` | `/api/projects` | Fetch all projects (Supports `?category=...` query) |
| `GET` | `/api/projects/:id` | Fetch specific project details by ID |
| `POST` | `/api/projects` | Add a new project to the database |
| `PUT` | `/api/projects/:id` | Update an existing project |
| `DELETE` | `/api/projects/:id`| Remove a project from the database |
| `GET` | `/api/publications`| Fetch research publications |
| `POST` | `/api/contact` | Submit contact inquiry (stored in DB) |
| `GET` | `/api/contact` | Retrieve stored messages (Admin view) |
| `GET` | `/api/stats` | High-level metrics for hero counters |
| `GET` | `/api/health` | Health & database status |

---

## 🗄️ Database Options

### Option A: Built-in SQLite (Default)
Runs immediately without installing any external database servers. Initialized and automatically seeded on first launch.

### Option B: MySQL
1. Connect to MySQL: `mysql -u root -p`
2. Create and run:
   ```sql
   CREATE DATABASE portfolio_db;
   USE portfolio_db;
   SOURCE database/mysql_schema.sql;
   ```

### Option C: PostgreSQL
1. Connect to PostgreSQL: `psql -U postgres`
2. Create and run:
   ```sql
   CREATE DATABASE portfolio_db;
   \c portfolio_db
   \i database/postgres_schema.sql
   ```

### Option D: MongoDB
Import `database/mongo_models.js` and connect using Mongoose.

---

## 👤 Resume Data Integrated

- **Name**: Archand S
- **Degree**: B.Tech in Artificial Intelligence (Quantum Technologies), Amrita Vishwa Vidyapeetham (Currently in 2nd Year)
- **Key Projects**:
  1. *RampSense*: Ramp-Aware LSTM Forecasting for PV (525K rows) and Wind SCADA (105K rows).
  2. *Dual-Branch Ensemble*: 6,898 ICBHI Respiratory Sound Cycle Classification (1D CNN + BiLSTM + ResNet18).
  3. *SSFP*: Continuous-depth Neural ODE runner with failure predictor & sloppiness analysis.
  4. *Classical vs ML AM Demodulation*: SNR & computational trade-offs.
  5. *Dijkstra Path Routing*: Multi-criteria safety & distance graph engine.
- **Publications**: *Lightweight Edge AI Enabled Multi Scale Detection for Automated Solar Photovoltaic Fault Localization on Embedded Edge Devices* (Elsevier Journal - Under review).
