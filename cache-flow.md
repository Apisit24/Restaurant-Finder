# Backend Caching Flow

This document explains the search caching strategy implemented in the Restaurant Finder backend.

## Search Logic Flowchart

```mermaid
graph TD
    A[Frontend: Search Request] --> B{Backend: Check Database}
    B -- "Cache Hit (Keyword Found)" --> C[Parse JSONB Response Data]
    C --> D[Enhance Thumbnail Resolution]
    D --> E[Send Response: source='cache']

    B -- "Cache Miss (Keyword Not Found)" --> F[Call SerpAPI - Google Maps]
    F --> G[Transform Raw API Data to Restaurant Type]
    G --> H[Upsert Results to PostgreSQL 'search_caches']
    H --> I[Send Response: source='api']

    E --> J[Frontend: Render Results]
    I --> J
```

## Components Involved

1.  **Frontend**: Triggers search via `useSearch` hook.
2.  **Backend Controller (`searchController.ts`)**: Orchestrates the logic flow and data transformation.
3.  **Database Model (`searchModel.ts`)**: Handles TTL (Time To Live) and Postgres JSONB operations.
4.  **PostgreSQL**: Stores the cached search results for 1 hour (Default TTL logic).
5.  **SerpAPI**: External engine providing Google Maps local results when cache is empty.

## Data Strategy

- **JSONB Storage**: Compressed and indexed storage for flexible restaurant arrays.
- **Thumbnail Proxy**: High-resolution image processing happens on the fly during both Cache Hit and Cache Miss to ensure the best UI experience without inflating the database size.
