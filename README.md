# 🏥 CMS Frontend - Clinic Queue Management System

A React-based frontend for the Clinic Queue Management System (CMS) API.

##  Tech Stack
- React (Create React App)
- React Router DOM
- Axios
- CSS (Inline Styling)

## 👥 Roles & Features

| Role | Features |
|------|----------|
| Admin | View clinic info, Create & list users |
| Patient | Book appointments, View my appointments |
| Receptionist | View daily queue, Update queue status |
| Doctor | View today's queue, Add prescription & report |

## 📁 Folder Structure
```
src/
├── api/         # Axios instance with JWT interceptor
├── components/  # Navbar, ProtectedRoute
├── pages/       # Admin, Patient, Receptionist, Doctor pages
├── utils/       # Auth helper functions
├── App.js       # Routes & role-based redirects
└── index.js
```

## ⚙️ Setup & Run
```bash
npm install
npm start
```

## 🔗 API
Base URL: `https://cmsback.sampaarsh.cloud`

## 🔐 Login
No public registration. Users are created by Admin only.
