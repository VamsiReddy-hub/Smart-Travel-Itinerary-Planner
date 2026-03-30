# 🌍 SmartTrip — Smart Travel Itinerary Planner

A full-stack production-ready travel planning SaaS application built with **Angular 18**, **Node.js/Express**, and **MongoDB**.

---

## ✨ Features

### 🔐 Authentication
- JWT-based login and registration
- Protected routes via auth guards
- Persistent sessions with localStorage

### 📋 Dashboard
- Beautiful trip cards with cover images and duration badges
- Shimmer skeleton loading states
- Hover animations and delete with confirm dialog

### 📅 Itinerary Planner
- Day-by-day activity planning
- **Drag-and-drop** reordering (Angular CDK DragDrop)
- Color-coded time slots (Morning 🌅, Afternoon ☀️, Evening 🌇, Night 🌙)
- Add activities via a clean Material Dialog

### 💰 Budget Tracker
- Categorized expenses (Food, Travel, Stay, Activities, Misc)
- Animated progress bars showing spend by category
- Total spend summary with live updates

### 🗺️ Maps (Ready)
- Google Maps module wired up — just add your API key to `environment.ts`

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+
- **MongoDB** running locally (or Atlas URI)
- **Angular CLI** 18

### 1. Simple Setup (Run everything at once)

In the root directory, run:
```bash
npm install       # Install dependencies for the root (concurrently)
npm run dev       # Starts both Backend and Frontend together
```

> **Note:** If it's your first time, you still need to run `npm install` inside both `backend` and `frontend` folders as well.

### 2. Manual Setup (Step-by-Step)

### 2. Start the Backend

```bash
cd backend
npm install       # first time only
npm run dev       # uses nodemon for hot reload
```

> Server starts on **http://localhost:5000**
> Requires MongoDB on `mongodb://localhost:27017/smart-travel-planner`
> (Configure `MONGO_URI` in `backend/.env` for Atlas)

### 3. Seed Demo Data

```bash
cd backend
node seed.js
```

This creates a **demo user** and two sample trips (Paris & Tokyo) with full itineraries and expenses.

| Field    | Value              |
|----------|--------------------|
| Email    | demo@example.com   |
| Password | demo1234           |

### 4. Start the Frontend

```bash
cd frontend
npm install       # first time only
npm start         # runs ng serve with proxy
```

> App opens at **http://localhost:4200**
> API calls are proxied to the backend via `proxy.conf.json`

---

## 📁 Project Structure

```
Smart Travel Itinerary Planner/
├── backend/
│   ├── config/         # MongoDB connection
│   ├── controllers/    # Business logic (auth, trip, itinerary, expense)
│   ├── middleware/     # JWT auth middleware
│   ├── models/         # Mongoose schemas
│   ├── routes/         # REST API routes
│   ├── seed.js         # Demo data seeder
│   ├── server.js       # Express entry point
│   └── .env            # Environment variables
│
└── frontend/
    └── src/app/
        ├── components/ # Reusable: Layout, Dialogs (Create Trip, Activity, Expense)
        ├── guards/     # Auth guard
        ├── interceptors/ # JWT HTTP interceptor
        ├── pages/      # Login, Register, Dashboard, TripDetails
        └── services/   # AuthService, TripService
```

---

## 🔌 REST API Reference

| Method | Endpoint                              | Description               | Auth |
|--------|---------------------------------------|---------------------------|------|
| POST   | /api/auth/register                    | Register new user         | No   |
| POST   | /api/auth/login                       | Login, returns JWT        | No   |
| GET    | /api/auth/me                          | Get current user          | Yes  |
| GET    | /api/trips                            | Get all trips             | Yes  |
| POST   | /api/trips                            | Create a trip             | Yes  |
| GET    | /api/trips/:id                        | Get single trip           | Yes  |
| PUT    | /api/trips/:id                        | Update trip               | Yes  |
| DELETE | /api/trips/:id                        | Delete trip (cascades)    | Yes  |
| GET    | /api/trips/:tripId/itinerary          | Get itinerary             | Yes  |
| POST   | /api/trips/:tripId/itinerary          | Add/update a day          | Yes  |
| PUT    | /api/trips/:tripId/itinerary/:dayId   | Update day activities     | Yes  |
| GET    | /api/trips/:tripId/expenses           | Get expenses              | Yes  |
| POST   | /api/trips/:tripId/expenses           | Add expense               | Yes  |
| DELETE | /api/expenses/:id                     | Delete expense            | Yes  |

---

## 🗺️ Google Maps Setup (Optional)

1. Get an API key from [Google Cloud Console](https://console.cloud.google.com)
2. Edit `frontend/src/environments/environment.ts`:
   ```ts
   export const environment = {
     production: false,
     apiUrl: '/api',
     googleMapsApiKey: 'YOUR_API_KEY_HERE'
   };
   ```
3. The map component is already wired in the Overview tab

---

## 🎨 Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | Angular 18, Angular Material, CDK       |
| Styling    | Custom SCSS, CSS Variables, Animations  |
| State      | Angular Signals + RxJS BehaviorSubject  |
| Backend    | Node.js, Express 5                      |
| Database   | MongoDB + Mongoose 9                    |
| Auth       | JWT + bcryptjs                          |
| Dev Tools  | Nodemon, Angular CLI, proxy.conf.json   |
