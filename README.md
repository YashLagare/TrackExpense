# TrackExpense — Personal Income & Expense Tracker

A full-stack MERN (MongoDB, Express, React, Node.js) web application for tracking personal income, managing expenses, visualizing monthly financial summaries, and exporting transaction reports to Excel.

---

## Features

- **Authentication & Security**
  - User registration and login with password hashing (`bcryptjs`) and JWT authentication (`24h` token expiry).
  - Auth tokens are stored in the current browser session; there is no "Remember Me" option.
  - Protected routes on both frontend and backend.
  - Profile management (update name/email) and secure password change.
- **Dashboard Overview**
  - Monthly summary of total income, total expenses, net savings, and savings rate.
  - Visual expense distribution by category using interactive charts (`recharts`).
  - Recent transactions feed combining income and expenses.
- **Income & Expense Management**
  - Full CRUD (Create, Read, Update, Delete) for both income and expense entries.
  - New expenses are rejected when they exceed the available balance (recorded income minus existing expenses).
  - Time-frame filtering (`daily`, `weekly`, `monthly`, `yearly`) with aggregated totals and averages.
  - One-click Excel (`.xlsx`) export for income and expense records.
- **Responsive UI**
  - Built with Tailwind CSS v4, Framer Motion animations, Lucide icons, and toast notifications.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 7, Tailwind CSS v4, React Router v7, Axios, Recharts, Framer Motion, Lucide React, React Toastify, React Modal, SheetJS (`xlsx`) |
| **Backend** | Node.js (ESM), Express 5, Mongoose 9, JSON Web Token (`jsonwebtoken`), `bcryptjs`, `validator`, `cors`, `dotenv`, SheetJS (`xlsx`) |
| **Database** | MongoDB / MongoDB Atlas |
| **Deployment** | Vercel (Frontend static build + Backend serverless Node function) |

---

## Project Structure

```text
TrackExpense/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection with serverless caching
│   ├── controllers/
│   │   ├── dashboardController.js # Monthly summary & category distribution
│   │   ├── expenseController.js   # Expense CRUD, overview & Excel export
│   │   ├── incomeController.js    # Income CRUD, overview & Excel export
│   │   └── userController.js      # Auth, profile & password management
│   ├── middleware/
│   │   └── auth.js                # JWT verification middleware
│   ├── models/
│   │   ├── expenseModel.js
│   │   ├── incomeModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   ├── dashboardRoute.js
│   │   ├── expenseRoute.js
│   │   ├── incomeRoute.js
│   │   └── userRoute.js
│   ├── utils/
│   │   └── dateFilter.js          # Daily/weekly/monthly/yearly date ranges
│   ├── .env.example
│   ├── package.json
│   ├── server.js                  # Express app entry point
│   └── vercel.json                # Vercel serverless routing config
├── frontend/
│   ├── src/
│   │   ├── assets/                # Styles, colors, logos
│   │   ├── components/            # Layout, Navbar, Sidebar, Login, Signup, etc.
│   │   ├── pages/                 # Dashboard, Income, Expense, Profile
│   │   ├── utils/                 # Auth storage and client-side Excel export helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vercel.json                # SPA rewrite config for React Router
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## Environment Variables

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env` and fill in your values:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/trackexpense?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_here
PORT=4000
FRONTEND_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)
Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_URL=http://localhost:4000
```

---

## Local Development Setup

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas account (or local MongoDB instance)

### 1. Start the Backend
```bash
cd backend
npm install
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
# Edit .env with your MONGO_URI and JWT_SECRET
npm run dev
```
The API server will run at `http://localhost:4000`.

### 2. Start the Frontend
```bash
cd frontend
npm install
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
npm run dev
```
The frontend will run at `http://localhost:5173`.

---

## Deploying on Vercel (2-Project Setup)

Because this repository contains both `backend/` and `frontend/`, deploy them as **two separate Vercel projects** from the same GitHub repository:

### Step 1: Prepare MongoDB Atlas
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and copy the connection string (`MONGO_URI`).
3. Under **Network Access**, allow access from anywhere (`0.0.0.0/0`) so Vercel's serverless functions can connect.

### Step 2: Deploy the Backend
1. Go to [Vercel](https://vercel.com/new) and import your GitHub repository.
2. Set **Root Directory** to `backend`.
3. Add the following **Environment Variables**:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = a strong random secret string
4. Click **Deploy** and copy the deployed backend URL (e.g. `https://trackexpense-api.vercel.app`).

### Step 3: Deploy the Frontend
1. Import the same GitHub repository into a **new** Vercel project.
2. Set **Root Directory** to `frontend` (Framework Preset: **Vite**).
3. Add the **Environment Variable**:
   - `VITE_API_URL` = your deployed backend URL (e.g. `https://trackexpense-api.vercel.app` — no trailing slash)
4. Click **Deploy** and copy the deployed frontend URL (e.g. `https://trackexpense.vercel.app`).

### Step 4: Configure CORS on Backend
1. Open your **Backend** project in Vercel → **Settings** → **Environment Variables**.
2. Add `FRONTEND_URL` = your deployed frontend URL (`https://trackexpense.vercel.app`).
3. Trigger a **Redeploy** of the backend so the CORS update takes effect.

---

## API Endpoints

| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `POST` | `/api/user/register` | Register a new user | No |
| `POST` | `/api/user/login` | Login and receive JWT | No |
| `GET` | `/api/user/me` | Get current user profile | Yes |
| `PUT` | `/api/user/profile` | Update name and email | Yes |
| `PUT` | `/api/user/password` | Change password | Yes |
| `GET` | `/api/dashboard` | Monthly dashboard summary & charts | Yes |
| `POST` | `/api/income/add` | Add income record | Yes |
| `GET` | `/api/income/get` | Get all income records | Yes |
| `PUT` | `/api/income/update/:id` | Update an income record | Yes |
| `DELETE` | `/api/income/delete/:id` | Delete an income record | Yes |
| `GET` | `/api/income/overview` | Income overview by `?range=` | Yes |
| `GET` | `/api/income/downloadexcel` | Download income `.xlsx` | Yes |
| `POST` | `/api/expense/add` | Add expense record | Yes |
| `GET` | `/api/expense/get` | Get all expense records | Yes |
| `PUT` | `/api/expense/update/:id` | Update an expense record | Yes |
| `DELETE` | `/api/expense/delete/:id` | Delete an expense record | Yes |
| `GET` | `/api/expense/overview` | Expense overview by `?range=` | Yes |
| `GET` | `/api/expense/downloadexcel` | Download expense `.xlsx` | Yes |
