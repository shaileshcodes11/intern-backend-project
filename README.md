# Intern Backend Project

## Project Overview
This project demonstrates a **scalable backend system with authentication** and a **simple frontend UI**. It includes:

- User registration & login with JWT authentication  
- Role-based access control (user vs admin)  
- CRUD operations on tasks  
- API versioning (`/api/v1/`)  
- Input validation & error handling  
- Basic frontend to interact with APIs  

**Tech Stack:**

- Backend: Django REST Framework  
- Database: MySQL  
- Frontend: Vanilla JS + HTML + CSS  
- Authentication: JWT  
- API Testing: Postman  

---

## Features

### Backend
- **User Registration & Login:** Password hashing & JWT tokens  
- **Role-based Access:** Users vs Admin  
- **Task CRUD APIs:** Create, Read, Update, Delete tasks  
- **API Versioning:** `/api/v1/`  
- **Error Handling & Validation:** Proper HTTP status codes & messages  
- **Database:** MySQL schema for Users & Tasks  

### Frontend
- Toggle between Login & Registration forms  
- JWT stored in `localStorage` for dashboard access  
- Dashboard to manage tasks (CRUD)  
- Display success/error messages  

### Security & Scalability
- Secure JWT handling  
- Input validation & sanitization  
- Modular project structure for easy scalability  
- Optional: Can be extended with Docker, caching, or load balancing  

---

## Getting Started

### Prerequisites
- Python 3.12+  
- MySQL  
- Node.js (optional for frontend live server)  
- Postman  

### Backend Setup

1. Clone the repo:

```bash
git clone https://github.com/<your-username>/intern-backend-project.git
cd intern-backend-project/backend
