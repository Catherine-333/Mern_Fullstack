# StudySpace — Smart Study Room & Library Booking Platform

A modern full-stack MERN platform that helps students discover peaceful libraries, reading halls, and co-study spaces, compare prices, view locations on an interactive OpenStreetMap, book seats without overlap conflicts, and plan focused daily study schedules.

> **Runs immediately in Demo Mode (localStorage fallback)** even if MongoDB isn't started yet, and automatically switches to **Live API Mode** when the Express + MongoDB backend is running!

## Features
- **Landing Page**: Hero search (location + date), featured spaces, how it works, hourly/daily/monthly pricing comparison.
- **Explore Study Spaces**: Debounced search, price slider, seat availability filters, facility tag filters, and sorting.
- **Interactive Location Map**: Leaflet + OpenStreetMap with custom price pin markers, rich popups, and search list sync.
- **Space Details**: Multi-image gallery, opening hours, amenities, embedded map, pricing breakdown, and live student reviews.
- **Seat Booking & Conflict Prevention**: Interactive seat selector blocking overlapping time slots for the same seat.
- **Demo Payment Checkout**: UPI, Debit Card, and Credit Card demo interface with printable confirmation receipt.
- **User Dashboard & My Bookings**: KPI cards, recently viewed spaces, booking status tracking, and cancellation with seat release.
- **Smart Study Planner & Focus Timer**: Built-in Pomodoro (25m) / Deep Focus (50m) timer and separated subject timetable.
- **Admin Dashboard**: Separate console to add/edit/delete libraries, manage seats, update booking statuses, and view registered users.

## Demo Login Credentials
| Role | Email | Password |
| --- | --- | --- |
| **Student User** | `student@studyspace.app` | `User@123` |
| **Admin** | `admin@studyspace.app` | `Admin@123` |

## Installation & Setup

### 1. Frontend
```bash
cd StudySpace
npm install
cp .env.example .env
npm run dev
```
Runs at `http://localhost:5173`.

### 2. Backend (Node.js + Express + MongoDB)
```bash
cd StudySpace/server
npm install
cp .env.example .env
# Update MONGODB_URI and JWT_SECRET in .env
npm run seed
npm run dev
```
Runs at `http://localhost:5000`.

## Environment Variables

**Frontend (`.env`)**
- `VITE_API_URL=http://localhost:5000/api`

**Backend (`server/.env`)**
- `PORT=5000`
- `MONGODB_URI=mongodb://127.0.0.1:27017/studyspace`
- `JWT_SECRET=replace_with_a_strong_random_secret_key`
- `JWT_EXPIRES_IN=7d`
- `CLIENT_URL=http://localhost:5173`
