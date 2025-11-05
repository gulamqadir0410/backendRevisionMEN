# 🧑‍💻 User Management API

A simple Express.js + MongoDB REST API for managing users.

## 🚀 Features
- Create, Read, Update, Delete (CRUD) users
- MongoDB + Mongoose integration
- Modular structure with routes and controllers

## 🧠 API Endpoints
| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST   | /users    | Create a new user |
| GET    | /users    | Get all users |
| GET    | /users/:id | Get user by ID |
| PUT    | /users/:id | Update user by ID |
| DELETE | /users/:id | Delete user by ID |

## ⚙️ Setup
1. Clone the repository  
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git

2.Install dependencies
    npm install

.env setup add .env on main directory level

MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/users
PORT=8080

add above in env var.

Start the Server Enjoy.
