# Premium Restaurant Finder (Clean Tech)

A sophisticated full-stack restaurant discovery application featuring real-time search, intelligent caching, search history suggestions, and interactive maps. Built with a premium "Clean Tech" Orange & White enterprise-grade UI.

---

## Key Features

- **Smart Search**: Real-time restaurant discovery with "Bang Sue" as the default location.
- **Search History Suggestions**: Intelligent dropdown suggestions based on your last 5 unique searches.
- **Performance Caching**: Multi-layer caching strategy (PostgreSQL JSONB) to minimize API latency and handle rate limits.
- **Restaurant Details**: Comprehensive view of restaurant info including ratings, price range, and contact details.
- **Interactive Maps**: Fully integrated Google Maps previews with embedded GPS coordinates and "Get Directions" routing.
- **Premium UI/UX**: Professional White & Orange solid theme with smooth animations, high-res image proxies, and responsive layouts.

---

## Technology Stack

### Frontend

- **React 19** (Vite + TypeScript)
- **Tailwind CSS 4.0** (Clean Enterprise UI Design)
- **React Router Dom** (Dynamic Page Routing)
- **Axios** (API Communication)
- **Hooks Patterns** (Unified ViewModel Layer)

### Backend

- **Node.js (Express)** (TypeScript)
- **PostgreSQL** (Data Persistence & Caching)
- **SerpAPI** (Google Maps Data Engine)
- **Nodemon** (Auto-Reload Development)

---

## Getting Started

### Prerequisites

- Node.js v20+
- PostgreSQL
- SerpAPI Key

### Backend Setup

1. Navigate to `backend` directory.
2. Create `.env` file:

   ```env
   PORT=3000
   CORS_ORIGINS=http://localhost:5173

   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=
   DB_NAME=postgres

   SERPAPI_KEY=
   ```

3. Install dependencies:

```bash
npm install
```

4. Run in development mode:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```

---

## Architecture Highlights

### Clean Architecture

The project follows strict separation of concerns:

- **Data Layer**: Isolated database models and external API services.
- **Domain Layer**: Framework-agnostic business logic (Caching TTL, Data Transformations).
- **UI Layer**: Pure JSX/TSX components focused solely on rendering.
- **ViewModel Layer**: React hooks managing state and complex side effects.

### Feature-Based Structure

Components and logic are grouped by business features (e.g., `features/restaurants`) to ensure extreme scalability and maintainability.

---
