# 🎬 Movie App (MERN) – Assignment Project

A full-stack MERN Movie Application with:
- Authentication (Register/Login)
- Role-based access (User/Admin)
- Admin Movie Management (CRUD)
- Movie search + sorting
- Pagination
- IMDb Top 250 Seed using BullMQ + Redis + Worker

---

## 🚀 Tech Stack

### Frontend
- React + React Router
- Material UI (MUI)
- Axios

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Role-based Middleware
- BullMQ (Queue)
- Redis (Queue storage)

---

## ✅ Features

### 👤 User
- Signup / Login
- View movies on homepage
- Search movies
- Sort movies
- Pagination

### 🛡️ Admin
- Admin login (role-based)
- Admin dashboard routes
- Add / Edit / Delete movies
- IMDb Top 250 seed API (Admin only)

### ⚙️ Background Processing (Queue)
- IMDb top 250 movies are fetched
- Movies are inserted using a queue worker
- Lazy insertion: 1 movie per second

---

# 📂 Project Structure

