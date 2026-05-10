# 🚢 Maritime Operations & Compliance System

A full-stack application designed for marine organizations to manage ship maintenance, safety drills, crew participation, and compliance tracking.

---

# 📌 Project Overview

This system helps maritime organizations ensure:

- Ships are properly maintained
- Safety drills are conducted on time
- Crew participation is tracked
- Compliance risks are automatically identified

It provides:
- Admin dashboard for operational control
- Crew dashboard for tasks and drill participation
- Compliance dashboard for risk monitoring

---

# ⚙️ Tech Stack

## Frontend
- React.js (JavaScript / TypeScript)
- Tailwind CSS
- Axios
- Chart.js (for analytics)

## Backend
- FastAPI / Node.js (Express)
- MongoDB / PostgreSQL
- JWT Authentication (if implemented)

---

# 🧱 System Architecture

Frontend (React)
        ↓
REST API (FastAPI / Node.js)
        ↓
Database (MongoDB / PostgreSQL)

---

# 🗂 Database Design

## 🚢 Ship
- Stores ship details
- Linked to maintenance tasks and drills

## 👤 Crew
- Users assigned to ships
- Participate in tasks and drills

## 🔧 Maintenance Task
- Created by admin
- Assigned to crew
- Tracks status: Pending / In Progress / Completed
- Includes due date & notes

## ⚠️ Safety Drill
- Scheduled safety events
- Tracks attendance and completion

---

# 🔗 Relationships

- Ship → has many Maintenance Tasks
- Ship → has many Safety Drills
- Crew ↔ assigned to Maintenance Tasks (many-to-many)
- Crew ↔ participates in Safety Drills (many-to-many)

---

# 🚀 Core Features

## 🔧 Ship Maintenance Module

### Admin
- Create maintenance tasks
- Assign tasks to crew
- Track status updates

### Crew
- View assigned tasks
- Update status
- Add notes/comments

---

## ⚠️ Safety Drill Module

### Admin
- Schedule safety drills (Fire, Evacuation, etc.)
- Assign drills to ships

### Crew
- View upcoming drills
- Mark attendance
- Submit completion status

---

## 📊 Compliance Dashboard

The system calculates compliance dynamically.

### Metrics:
- Maintenance completion rate
- Drill attendance rate
- Overdue maintenance tasks
- Missed safety drills

### Business Rules:
- Task not completed before due date → Overdue
- Missed drill → Non-compliant
- Compliance score = dynamic calculation

---

# 🧠 Compliance Logic

## Maintenance Compliance
Completed Tasks / Total Tasks

## Drill Compliance
Attended / Assigned Crew

## Overall Compliance Score
(Maintenance + Drill Score) / 2

---

# 📁 Project Structure

## Backend
backend/
│── app/
│   ├── models/
│   ├── routes/
│   ├── db/
│   ├── utils/
│── main.py

## Frontend
frontend/
│── src/
│   ├── pages/
│   ├── components/
│   ├── services/
│   ├── hooks/
│── App.js

---

# 🔌 API Endpoints

## Maintenance
- POST /maintenance → Create task
- GET /maintenance → Get all tasks
- PUT /maintenance/:id → Update task

## Safety Drills
- POST /drills → Create drill
- GET /drills → Get drills
- POST /participation → Mark attendance

## Compliance
- GET /dashboard/compliance → Compliance summary

---

# 🖥 Frontend Pages

- Dashboard (Compliance Overview)
- Maintenance Management
- Safety Drill Management
- Crew Dashboard

---

# 🧪 Business Flow

## Admin Flow:
1. Login
2. Create maintenance tasks / drills
3. Assign to crew
4. Monitor compliance dashboard

## Crew Flow:
1. Login
2. View assigned tasks and drills
3. Update status / attendance
4. Add notes

---

# 📊 Key Features Implemented

- Role-based access (Admin / Crew)
- Task lifecycle management
- Drill attendance tracking
- Real-time compliance calculation
- Dashboard analytics
- Clean modular architecture

---

# 🧠 Design Decisions

- Used relational-style structure in MongoDB for scalability
- Separated maintenance and drill modules
- Compliance calculated dynamically (not stored)
- Designed for multi-ship scalability
- Clean API-first architecture

---

# 🚀 Setup Instructions

## Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

## Frontend
cd frontend
npm install
npm run dev

---

# 📌 Future Improvements

- Email / notification system for overdue tasks
- Automated compliance alerts
- Advanced analytics dashboard
- Docker containerization
- Cloud deployment (AWS / Render / Vercel)

---

# 📤 Submission Highlights

This project demonstrates:

- System design thinking
- Database modeling skills
- REST API architecture
- Full-stack integration
- Real-world compliance logic implementation