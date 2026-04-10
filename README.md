# 📝 Task Manager App

A simple full-stack Task Manager application built with **Django (Backend)** and **React + Vite (Frontend)**.
This project demonstrates CRUD operations, API integration, state management, and Docker setup.

---

## 🚀 Quick Start (Recommended)

Run the entire project using Docker:

```
docker-compose up --build
```

### Access:

* Frontend: http://localhost:5173
* Backend: http://localhost:8000/tasks/

---

## 🚀 Features

* Create tasks
* View all tasks
* Mark tasks as completed / pending
* Edit task title
* Delete tasks
* Filter tasks (All / Completed / Pending)
* Persistent storage (SQLite)
* Basic error handling & validation
* Dockerized setup

---

## 🛠️ Tech Stack

### Backend

* Django
* Django REST Framework

### Frontend

* React (Vite)
* Tailwind CSS
* Axios

### DevOps

* Docker
* Docker Compose

---

## 📁 Project Structure

```
task-manager/
├── backend/
├── frontend/
├── docker-compose.yml
└── README.md
```

---

## ⚙️ API Endpoints

| Method | Endpoint    | Description     |
| ------ | ----------- | --------------- |
| GET    | /tasks/     | Get all tasks   |
| POST   | /tasks/     | Create new task |
| PATCH  | /tasks/:id/ | Update task     |
| DELETE | /tasks/:id/ | Delete task     |

---

## 🐳 Running with Docker

```
docker-compose up --build
```

---

## ⚙️ Alternative: Run Without Docker (Optional)

### Backend

```
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend

```
cd frontend
npm install
npm run dev
```

---

## ⚠️ Notes

* The frontend uses `http://127.0.0.1:8000` as the API base URL.
* This works for both local development and Docker since the frontend runs in the browser.
* SQLite is used for simplicity and development purposes.
* For production, PostgreSQL is recommended.
* No additional configuration is required to run the project.

---

## ✅ Improvements (Future Work)

* Add authentication
* Add pagination
* Add unit and integration tests
* Improve UI/UX

---
