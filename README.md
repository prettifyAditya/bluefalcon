# BlueFalconWeb

Fullstack web application built with **Next.js** (App Router), **Express.js** backend, **MySQL**, and **Drizzle ORM**.

---

## ⚙️ Port Configuration

| Service | Port | Local URL |
| :--- | :--- | :--- |
| **Frontend (Next.js)** | `6005` | [http://localhost:6005](http://localhost:6005) |
| **Backend (Express API)** | `6006` | [http://localhost:6006](http://localhost:6006) |

---

## 🚀 Quick Start Guide

### 1. Prerequisites

- **Node.js**: v18 or higher (v20+ recommended)
- **MySQL**: MySQL Server installed and running (default port `3306`)

---

### 2. Environment Variables Setup (`.env`)

Verify or configure your `.env` file in the root directory:

```env
# Backend Server Configuration
PORT=6006

# Database Configuration (MySQL)
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=bluefalconweb
DB_PORT=3306

# Basic Auth Credentials
BASIC_AUTH_USER=API.bluefalconweb
BASIC_AUTH_PASS=Admin@bluefalconweb

# Frontend Public Variables
NEXT_PUBLIC_BASIC_AUTH_USER=API.bluefalconweb
NEXT_PUBLIC_BASIC_AUTH_PASS=Admin@bluefalconweb
NEXT_PUBLIC_API_URL=http://localhost:6006/api
NEXT_PUBLIC_CANONICAL_URL=https://www.bluefalconweb.com

# Security
JWT_SECRET=lBsc5yj2LwmR/rNn4tDEMj066B4JrtC8cC8C8VYBprfpI=
```

> **Note**: If your MySQL `root` user has a password, update `DB_PASS=your_password`.

---

### 3. Database Creation & Migration

#### Step 3.1: Create the Database
Ensure your MySQL server is running, then create the database if it doesn't exist:

```sql
CREATE DATABASE IF NOT EXISTS bluefalconweb_db;
```

#### Step 3.2: Run Migrations / Push Schema

You have two ways to set up the database tables:

##### Option A: Direct Push (Fastest & Recommended)
Directly pushes all tables defined in `db/schema/` straight into MySQL:
```bash
npm run db:push
```

##### Option B: Standard Migration Workflow
Generates migration SQL files and then applies them:
```bash
# 1. Generate migration files into db/migrations
npm run db:generate

# 2. Execute and apply migrations to MySQL
npm run db:migrate
```

##### Open Drizzle Studio (Database GUI)
To view and manage your database tables and data in a web browser:
```bash
npm run db:studio
```

---

### 4. Running the Project

#### Development Mode (Fullstack: Frontend + Backend)
Run both backend (`6006`) and frontend (`6005`) simultaneously with a single command:
```bash
npm run fullstack
```

#### Run Services Separately
- **Backend Only** (Express on port `6006` with auto-reload):
  ```bash
  npm run server
  ```
- **Frontend Only** (Next.js on port `6005` with Turbopack):
  ```bash
  npm run dev
  ```

---

### 5. Production Build & Deployment

#### Build the Next.js Frontend:
```bash
npm run build
```

#### Run Fullstack in Production:
```bash
npm run prod-fullstack
```

#### Or Run Individually:
- **Production Backend**:
  ```bash
  npm run start:backend
  ```
- **Production Frontend**:
  ```bash
  npm run start:frontend
  ```

---

## 📦 Available Scripts Reference

| Script | Command | Description |
| :--- | :--- | :--- |
| `npm run fullstack` | `concurrently "npm run server" "npm run dev"` | Runs both backend and frontend concurrently in development mode |
| `npm run dev` | `next dev --port 6005 --turbopack` | Starts Next.js development server on port **6005** |
| `npm run server` | `nodemon server.js` | Starts Express API backend on port **6006** with nodemon |
| `npm run build` | `next build` | Builds the Next.js production bundle |
| `npm run prod-fullstack` | `concurrently "node server.js" "next start -p 6005"` | Starts both backend and production Next.js server concurrently |
| `npm run start` | `node server.js` | Starts Express backend in production mode |
| `npm run start-next` | `next start -p 6005` | Starts Next.js frontend in production mode on port **6005** |
| `npm run start:frontend` | `next start -p 6005` | Production frontend starter |
| `npm run start:backend` | `node server.js` | Production backend starter |
| `npm run db:push` | `drizzle-kit push` | Pushes the Drizzle schema directly to MySQL |
| `npm run db:generate` | `drizzle-kit generate` | Generates SQL migration files from the schema into `./db/migrations` |
| `npm run db:migrate` | `node db/migrate.js` | Applies pending migrations from `./db/migrations` to MySQL |
| `npm run db:studio` | `drizzle-kit studio` | Opens Drizzle Studio GUI for visual database management |
| `npm run lint` | `eslint` | Runs ESLint check |

---

## 📁 Project Structure

```text
├── API/                        # Express Route Controllers
│   ├── authController.js       # Authentication & user authorization logic
│   ├── contactUsController.js  # Contact queries handling
│   └── staticController.js     # Static page data handling
├── app/                        # Next.js App Router (Frontend)
│   ├── (admin)/                # Admin panel routes & dashboard
│   ├── (frontend)/             # Public facing routes & pages
│   ├── layout.tsx              # Root HTML & body layout
│   └── page.tsx                # Homepage
├── components/                 # Reusable React UI Components
├── db/                         # Database Configuration & Schema
│   ├── index.js                # MySQL connection pool & Drizzle client
│   ├── migrate.js              # Migration execution script
│   └── schema/                 # Drizzle table schemas
│       ├── contactUs.schema.js
│       ├── staticData.schema.js
│       ├── userData.schema.js
│       └── userPagesPermissions.schema.js
├── routes/                     # Express API Routers
│   ├── authRoutes.js
│   ├── contactUsRoutes.js
│   └── staticRoutes.js
├── store/                      # State Management (Redux / API Slices)
├── uploads/                    # Uploaded assets and images
├── drizzle.config.js           # Drizzle Kit configuration (reads from .env)
├── next.config.ts              # Next.js configuration
├── package.json                # Project dependencies and npm scripts
├── server.js                   # Express server entry point (port 6006)
└── .env                        # Environment configurations
```

---

## 🛠️ Troubleshooting

- **Database Connection Failed (`ECONNREFUSED 127.0.0.1:3306`)**:
  - Make sure your MySQL server is running (e.g. via MySQL Service or XAMPP).
  - Verify credentials (`DB_USER`, `DB_PASS`, `DB_NAME`) in [.env](file:///.env).
- **Table Does Not Exist**:
  - Run `npm run db:push` to automatically create all missing tables in MySQL.
- **Port Conflict**:
  - If port `6005` or `6006` is already occupied, terminate the conflicting process or change the port numbers in [.env](file:///.env) and [package.json](file:///package.json).
