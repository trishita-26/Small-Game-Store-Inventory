# 🎮 GameStore — Full-Stack Game Catalog App

A full-stack application for managing a video game catalog, built with **ASP.NET Core Minimal API** (backend) and **React + Vite + TypeScript** (frontend).

---

## 📁 Project Structure

```
.net/
├── GameStore.Api/          ← ASP.NET Core backend (REST API + SQLite)
│   ├── Data/               ← EF Core DbContext + seed data + migrations
│   ├── Dtos/               ← Request/response data transfer objects
│   ├── Endpoints/          ← Minimal API route handlers
│   ├── Models/             ← Entity classes (Game, Genre)
│   └── Program.cs          ← App entry point
│
└── GameStore.React/        ← React frontend (Vite + TypeScript + Tailwind)
    ├── src/
    │   ├── api/            ← Axios client with proxy config
    │   ├── services/       ← gamesService, genresService
    │   ├── types/          ← TypeScript interfaces
    │   ├── hooks/          ← useGames, useGenres
    │   ├── context/        ← ToastContext (global notifications)
    │   ├── components/     ← UI, layout, game, filter components
    │   └── pages/          ← HomePage, Detail, Add, Edit, 404
    └── vite.config.ts      ← Dev proxy → localhost:5004
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version |
|------|---------|
| .NET SDK | 8.0+ |
| Node.js | 18+ |
| npm | 9+ |

---

### 1. Run the Backend API

```bash
cd GameStore.Api
dotnet run
```

- API starts on **http://localhost:5004**
- SQLite database (`GameStore.db`) is created automatically on first run
- Genres are seeded automatically: Fighting, RPG, Platformer, Racing, Sports

### 2. Run the Frontend

```bash
cd GameStore.React
npm install       # first time only
npm run dev
```

- App opens at **http://localhost:5173**
- Vite proxies all `/api/*` requests to `http://localhost:5004` — no CORS issues

---

## 🔌 API Reference

Base URL: `http://localhost:5004`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|-------------|
| `GET` | `/games` | List all games | — |
| `GET` | `/games/{id}` | Get game by ID | — |
| `POST` | `/games` | Create a new game | `{ name, genreId, price, releaseDate }` |
| `PUT` | `/games/{id}` | Update a game | `{ name, genreId, price, releaseDate }` |
| `DELETE` | `/games/{id}` | Delete a game | — |
| `GET` | `/genres` | List all genres | — |

### Example: Create a Game

```bash
curl -X POST http://localhost:5004/games \
  -H "Content-Type: application/json" \
  -d '{"name":"Elden Ring","genreId":2,"price":59.99,"releaseDate":"2022-02-25"}'
```

---

## ✨ Features

### Frontend (React)
- **Game Catalog** — Responsive grid (1 → 4 columns) of all games
- **Live Search** — Filter games by name in real time
- **Genre Filter** — One-click pill buttons to filter by genre
- **Add Game** — Form with real-time field validation
- **Edit Game** — Pre-populated form for updating game details
- **Delete Game** — Modal confirmation before deletion
- **Game Detail Page** — Full view with all game info
- **Toast Notifications** — Success/error/info slide-up alerts
- **Loading & Empty States** — Graceful handling of all data states
- **404 Page** — Custom not-found page
- **Fully Responsive** — Works on mobile, tablet, and desktop

### Backend (ASP.NET Core)
- **Minimal API** — Lightweight route handlers with no controller overhead
- **Entity Framework Core** — ORM for database access
- **SQLite** — Zero-config embedded database
- **Auto Migration** — DB schema applied on startup
- **Data Validation** — `DataAnnotations` enforced on all endpoints
- **Seeding** — Genre lookup table populated on first run

---

## 🎯 Practical Uses

### 1. 🏠 Personal Game Library Tracker
Track your owned games, their genres, prices paid, and release dates. Filter by genre to quickly browse what type of game you want to play tonight.

### 2. 🏪 Small Game Store Inventory Management
A store owner can use this to maintain a digital catalog of games in stock — adding new arrivals, editing prices, and removing discontinued titles.

### 3. 📚 Learning Resource — Full-Stack .NET + React
This project is an ideal **learning reference** for developers studying:
- ASP.NET Core Minimal APIs and EF Core patterns
- React with TypeScript, hooks, and context
- How to connect a React frontend to a .NET backend via REST
- Vite proxy setup for local development without CORS

### 4. 🧩 Starter Template / Boilerplate
Fork this project as a **starter template** for any CRUD-based application. The pattern — minimal API + EF Core + Vite React + Tailwind — scales cleanly to more complex domains (e.g., books, products, employees).

### 5. 🎓 Student Portfolio Project
Demonstrates understanding of:
- RESTful API design
- Database modeling with relationships (Game → Genre)
- Frontend state management, routing, and form validation
- Modern dark-themed UI/UX design

### 6. 🔧 Prototype for Larger Game Platform
Use this as the foundation to extend with:
- User authentication (ASP.NET Identity / JWT)
- Game cover image uploads
- User reviews and ratings
- Wishlist / favorites per user
- Pagination and sorting on the catalog

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Backend Framework | ASP.NET Core 8 Minimal API |
| ORM | Entity Framework Core |
| Database | SQLite |
| Language (BE) | C# 12 |
| Frontend Framework | React 18 |
| Build Tool | Vite |
| Language (FE) | TypeScript |
| Styling | Tailwind CSS v3 |
| Icons | Lucide React |
| HTTP Client | Axios |
| Routing | React Router DOM v6 |

---

## 📋 Validation Rules

| Field | Rules |
|-------|-------|
| Name | Required, max 50 characters |
| Genre | Required, must be a valid genre ID (1–50) |
| Price | Required, between $1 and $100 |
| Release Date | Required |

---

## 📦 Build for Production

```bash
# Backend
cd GameStore.Api
dotnet publish -c Release

# Frontend
cd GameStore.React
npm run build
# Output in GameStore.React/dist/
```

---

## 📝 License

This project is for educational purposes. Feel free to use, modify, and extend it for your own projects.
