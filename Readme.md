# Backend Developer Assignment – Task Management API

## Overview

This project implements a simple backend system with authentication and role-based access using Node.js, Express, and MySQL. It allows users to register, log in, and manage their own tasks through secure APIs.

---

## Tech Stack

* Node.js
* Express.js
* MySQL (XAMPP)
* JWT Authentication
* bcrypt (password hashing)

---

## Features

* User Registration & Login
* Password hashing using bcrypt
* JWT-based authentication
* Protected routes using middleware
* Task creation and retrieval (user-specific)
* Clean and modular backend structure

---

## API Endpoints

### 🔐 Auth APIs

**POST /register**

```json
{
  "email": "test@gmail.com",
  "password": "1234"
}
```

**POST /login**

```json
{
  "email": "test@gmail.com",
  "password": "1234"
}
```

Response:

```json
{
  "token": "JWT_TOKEN"
}
```

---

### 📦 Task APIs

**POST /tasks** (Protected)

* Header: Authorization: <token>

```json
{
  "title": "My Task"
}
```

---

**GET /tasks** (Protected)

* Header: Authorization: <token>

Returns all tasks for logged-in user

---

## Setup Instructions

1. Clone the repository
2. Install dependencies

```bash
npm install
```

3. Setup MySQL (XAMPP)

* Create database: `test_db`
* Create tables:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255),
  password VARCHAR(255),
  role VARCHAR(50)
);

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255),
  user_id INT
);
```

4. Start server

```bash
node app.js
```

---

## Scalability Note

This system can be scaled by:

* Separating authentication and task services into microservices
* Adding caching (Redis) for frequently accessed data
* Using load balancers for handling high traffic
* Implementing proper indexing in database

---

## Notes

* Due to time constraints, core functionality was prioritized
* Focus was on authentication, security, and API structure
