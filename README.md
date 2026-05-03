# Smart Resource Waste Analytics System

A web‑based platform to monitor, report, and analyze electricity and water wastage across campuses and institutions. The system enables users to report resource wastage, earn gamified points, and view real‑time analytics dashboards while allowing administrators to identify high‑waste areas and trends.

> This project is a **team effort**, with **Narla Varshitha** serving as the **Team Lead**.  
> The current implementation is a **conceptual prototype** using in‑built sample data for demonstration purposes, not a fully deployed production system.

---

## 📌 Table of Contents

- [Problem Statement](#-problem-statement)
- [Overview](#-overview)
- [🔄 How to Use / User Flow](#-how-to-use--user-flow)
- [Features](#-features)
- [🏗️ Tech & Design Decisions](#-tech--design-decisions)
- [📊 Database Design](#-database-design)
- [🔗 API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
- [🤝 Contributing](#-contributing)
- [🖼️ Screenshots / Demo Views](#-screenshots--demo-views)
- [License](#-license)

---

## 🧩 Problem Statement

In many campuses and institutions, electricity and water are wasted due to negligence, lack of awareness, and absence of proper monitoring. Although individuals may occasionally notice and fix issues like fans left on or water leakage, there is no centralized system to track recurring wastage, identify high‑risk locations, or provide data‑driven insights. As a result, wastage continues unnoticed, accountability is missing, and management cannot take timely corrective action.

---

## 📊 Overview

The **Smart Resource Waste Analytics System** is a web‑based platform designed to monitor and analyze resource wastage in a campus environment. It allows users to report incidents related to electricity and water wastage, stores these reports in a database, and provides real‑time analytics through dashboards and charts.

Key aspects of the system:
- Secure user authentication and role‑based access.
- Standardized reporting for issues like lights/fans left on, water leakage, and other wastage types.
- Gamification via points and a leaderboard to encourage user participation.
- Real‑time updates using Socket‑based communication.
- Admin analytics dashboards to visualize trends, high‑waste locations, and issue types.

The system helps institutions identify waste patterns, reduce utility costs, and promote sustainable resource usage.

---

## 🔄 How to Use / User Flow

### 👤 Normal User (Conceptual)

1. **Register or Log In**  
   - In the final product, the user would sign up or log in with their credentials.

2. **Report Wastage**  
   - User submits a wastage report (electricity, water, fan, light, leakage, etc.) with:
     - Issue type
     - Location
     - Description
     - Timestamp

3. **Earn Points**  
   - System awards points for each valid report.

4. **View Contributions & Leaderboard**  
   - User can:
     - View their past reports.
     - Track earned points.
     - See their ranking on the leaderboard.

### 🧑‍💼 Admin (Conceptual)

1. **Log In**  
   - Admin logs in with admin credentials.

2. **Access Analytics Dashboard**  
   - Admin can:
     - View high‑waste locations.
     - Monitor issue trends.
     - Track daily report counts and patterns.

3. **Take Corrective Actions**  
   - Admin uses insights (charts, trends, and location‑wise data) to:
     - Plan maintenance.
     - Raise awareness campaigns.
     - Implement policies to reduce wastage.

---

## ✅ Features

- **Authentication** (Conceptual)  
  - User registration and login with secure password hashing.
  - JWT‑based token authentication for sessions.

- **Role‑Based Access**  
  - Separate roles for users and administrators.
  - Admin‑only access to analytics, raw reports, and configuration views.

- **Waste Reporting**  
  - Report wastage types: electricity, water, fan, light, water leakage, and custom issues.
  - Fields: issue type, location, description, timestamp, status (`Pending` / `Resolved`).

- **Gamification**  
  - Automatic points awarded for valid reports.
  - Leaderboard showing top contributors by total points.

- **Analytics Dashboard**  
  - Issue‑wise statistics (how many fans, lights, leaks, etc.).
  - Location‑wise breakdown (which buildings/floors have highest wastage).
  - Daily and weekly trend charts for reported incidents.
  - Computed “waste score” for high‑risk areas.

- **Real‑Time Updates**  
  - Socket‑based communication to push new reports to dashboards instantly.
  - Live updates on recent activity and leaderboard.

- **User & Admin Views**  
  - Users can view their reports, earned points, and rank.
  - Admins can monitor trends, high‑waste locations, and export summary data.

- **UI/UX**  
  - Responsive, clean interface suitable for desktop and mobile.
  - Intuitive forms and navigation for both users and administrators.

---

## ⚙️ Technology Stack

### Frontend
- React.js
- HTML5 and CSS3
- Bootstrap or custom responsive styling
- Chart.js for interactive dashboards
- Axios for API communication

### Backend
- Node.js
- Express.js for RESTful API
- JWT (JSON Web Tokens) for authentication
- Socket‑based real‑time communication (e.g., Socket.IO)

### Database
- MongoDB (NoSQL)
  - Collections for `users`, `reports`, and analytics‑aggregated data

### Security & Utilities
- `bcrypt` for secure password hashing
- Environment variables for configuration (e.g., database URI, JWT secret)
- Git + GitHub for version control

---

## 🏗️ Tech & Design Decisions

- Chose **MongoDB** for its flexibility in handling dynamic report data and analytics aggregation.
- Selected **React + Node.js + Express** stack for its simplicity, scalability, and strong ecosystem support.
- Used **JWT authentication** to ensure secure and stateless user sessions.
- Implemented **socket‑based communication** to enable real‑time updates on dashboards.
- Designed a **gamification system (points & leaderboard)** to encourage user participation and engagement.

---

## 📊 Database Design

The system is structured around the following core collections:

### 👤 User Collection

Stores:
- `name`: User’s full name
- `email`: Unique email address
- `password`: Hashed password (using `bcrypt`)
- `role`: `user` or `admin`
- `points`: Gamified points earned via reports
- `createdAt`: Timestamp of account creation

### 📄 Report Collection

Stores:
- `userId`: Reference to the reporting user
- `issueType`: e.g., `fan`, `light`, `waterLeakage`, `others`
- `location`: Campus, building, floor, room
- `description`: Optional details
- `timestamp`: Date and time of report
- `status`: `pending` / `resolved`

### 🏆 Leaderboard

- Computed dynamically using aggregation on `users.points`.
- Displays top contributors based on total points earned.

### 📈 Analytics

- Aggregated data derived from `reports` using MongoDB pipeline:
  - Issue‑wise distribution
  - Location‑wise distribution
  - Waste scoring metrics (e.g., frequency‑based score per location)
  - Daily reporting trends

---

## 🔗 API Endpoints

### Authentication

- `POST /api/auth/register` — Register a new user.
- `POST /api/auth/login` — Authenticate user and generate JWT token.

### Reports

- `POST /api/reports` — Submit a new wastage report (requires authentication).
- `GET /api/reports` — Retrieve all reports (admin‑only or filtered by user).
- `GET /api/reports/:id` — Retrieve a specific report by ID.
- `DELETE /api/reports/:id` — Delete a report (optional, admin‑only).
- `PATCH/PUT /api/reports/:id` — Update report status (e.g., mark as `resolved`).

### Users (Admin – Optional)

- `GET /api/users` — Retrieve list of users (only if implemented; otherwise not exposed).

### Analytics

- `GET /api/analytics/issues` — Issue‑wise statistics.
- `GET /api/analytics/locations` — Location‑wise analysis.
- `GET /api/analytics/daily` — Daily report trends.

### Leaderboard

- `GET /api/leaderboard` — Top users by points.

### ⚡ Real‑Time Events (Socket)

- Emits `new-report` — when a new wastage report is created.
- Emits `leaderboard-update` — when a user earns or receives points.
- Emits `dashboard-update` — when analytics data changes.

---

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/smart-resource-waste-analytics.git
   cd smart-resource-waste-analytics
   ```

2. **Set up environment variables**
   - Create `.env` (or copy `.env.example`) in the backend folder and update:
     ```bash
     MONGO_URI=mongodb://localhost:27017/smart_resource_waste
     JWT_SECRET=your-strong-secret-key
     PORT=5000
     FRONTEND_URL=http://localhost:3000
     ```

3. **Install dependencies**
   - Backend:
     ```bash
     cd backend
     npm install
     ```
   - Frontend:
     ```bash
     cd ../frontend
     npm install
     ```

4. **Run the application**
   - Start the backend:
     ```bash
     cd backend
     npm start
     ```
   - Start the frontend:
     ```bash
     cd frontend
     npm start
     ```
   - Visit `http://localhost:3000` in your browser.

5. **Optional: Seed initial data**
   - Run a seed script (if included) to create sample users and reports:
     ```bash
     cd backend
     npm run seed
     ```

---

## 🤝 Contributing

This project is a **team effort**. If you are one of the team members:

- **You can and should be invited as a collaborator** on the GitHub repository so you can push code, create issues, and update this README together.

### General contribution note (for open‑source feel):

Contributions are welcome! To contribute:

1. Fork the repository (if you are not a collaborator).
2. Create a new branch (e.g., `feature/your-feature-name`).
3. Make your changes.
4. Commit and push.
5. Open a Pull Request.

Please ensure your code is clean, well‑documented, and follows consistent style.

---

## 🖼️ Screenshots / Demo Views

This project was presented as a **conceptual prototype** showing the intended UI and analytics views. The current demo uses **in‑built sample data** instead of real user input or login. The following screenshots represent the expected application screens:

- **Waste Report Screen (Sample UI)**  
  ![Waste report dashboard](screenshots/dashboard-concept.png)

- **Analytics Dashboard View**  
  ![Analytics graph](screenshots/analytics-graph.png)

- **Report View (Conceptual)**  
  ![action insights](screenshots/report.png)

---

## 📄 License

This project is licensed under the **MIT License**. See `LICENSE` in the repository for details.

---

> **Team Lead**: Narla Varshitha  
> For any queries or suggestions, please open an issue or create a pull request.
