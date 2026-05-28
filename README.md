# Student Management System

## Project Description

The Student Management System is a full-stack web application developed to help schools manage student records digitally in a secure and efficient way. The system allows the Director of Studies (DOS) to manage classes, students, and reports through a centralized dashboard.

The application replaces manual paper-based processes by providing features such as authentication, class management, student enrollment, dashboard statistics, and report generation.

---

# Features

* User Registration and Login
* JWT Authentication
* Protected Routes
* Dashboard Statistics
* Class Management
* Student Management (CRUD)
* Reports Generation by Date Range
* Responsive UI with Tailwind CSS
* MySQL Database Integration

---

# Technologies Used

## Frontend

* React.js
* Vite
* Tailwind CSS
* Axios
* React Router DOM

## Backend

* Node.js
* Express.js
* JWT Authentication
* bcrypt Password Hashing

## Database

* MySQL

---

# Project Structure

```bash
student-management/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── db.js
│   ├── server.js
│   ├── .env
│
└── README.md
```

---

# Installation Guide

## Backend Setup

### 1. Navigate to backend folder

```bash
cd backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=student_management_system
DB_PORT=3306

PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

### 4. Start backend server

```bash
node server.js
```

---

## Frontend Setup

### 1. Navigate to frontend folder

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Start frontend

```bash
npm run dev
```

---

# API Endpoints

## Authentication

| Method | Endpoint           |
| ------ | ------------------ |
| POST   | /api/auth/register |
| POST   | /api/auth/login    |

## Classes

| Method | Endpoint         |
| ------ | ---------------- |
| GET    | /api/classes     |
| POST   | /api/classes     |
| DELETE | /api/classes/:id |

## Students

| Method | Endpoint          |
| ------ | ----------------- |
| GET    | /api/students     |
| POST   | /api/students     |
| PUT    | /api/students/:id |
| DELETE | /api/students/:id |

## Reports

| Method | Endpoint               |
| ------ | ---------------------- |
| GET    | /api/reports?from=&to= |

---

# Security Features

* Password hashing using bcrypt
* JWT authentication
* Protected backend routes
* Protected frontend routes
* Environment variable configuration

---

# Dashboard Features

* Total Classes
* Total Students
* Recent Students
* Students Per Class
* Welcome Message

---

# Author

Student Management System Project
Software Development – L5SOD
Academic Year 2025–2026
