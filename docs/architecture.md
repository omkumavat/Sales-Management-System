# Sales Management System — Architecture Document

- This document describes the architecture of the Sales Management System, covering backend design, frontend structure, data flow, folder structure, and module responsibilities.

## 1️⃣ Backend Architecture

- The backend is built with Node.js + Express and uses PostgreSQL/Supabase as the database layer.
- Key Design Principles
- Modular MVC-like structure
- Controllers handle HTTP logic
- Services contain business logic
- Database files handle configuration
- Routes map API paths to controllers
- Optimized SQL queries for handling 1M+ rows
- Lightweight server for fast request/response cycle

#### Backend Components

| Component        | Description                                      |
|------------------|--------------------------------------------------|
| Express App      | Handles routing, middleware, error handling      |
| Supabase Client  | Manages database connections + queries           |
| Controllers      | Request handling, response formatting            |
| Services         | Core logic for search, filter, pagination        |
| Routes           | API endpoints mapping                            |

#### Backend Workflow

- Client hits endpoint → /customers/fetch, /search/fetch, etc.
- Route forwards request to correct Controller
- Controller validates params and calls Service
- Service executes optimized SQL queries using Supabase
- Response is returned in structured format

## 2️⃣ Frontend Architecture

- The frontend uses React (Vite) with component-based architecture.
- **Key Design Principles**
     - Modular UI components
     - Clean separation of concerns
     - Only required re-renders
     - Server-side data operations (search, filter, sort)
     - Centralized API handlers
     - TailwindCSS for styling

#### Frontend Components
| Component        | Description                                      |
|------------------|--------------------------------------------------|
| App.jsx          | Main entry, routes, layout structure             |
| Sidebar          | Navigation                                       |
| Header           | Title, actions, buttons                          |
| SearchBar        | Debounced real-time search                       |
| DataTable        | Table rendering + sorting triggers               |

- State Management
    - No external state library; uses:
    - ```useState```
    - ```useEffect```
    - ```useRef```

## 3️⃣ Data Flow
- End-to-End Data Flow (High Level)

```bash
User Action (Search / Filter / Sort / Pagination)
        |
        v
Frontend (React)
        |
  sends query params
        |
        v
Backend (Express)
        |
  Controller -> Service -> SQL Query
        |
        v
PostgreSQL / Supabase Database
        |
        v
Backend Response (JSON)
        |
        v
Frontend Renders Updated Table
```

- Search Flow
```bash
SearchBar -> API Call -> /search/fetch?query=...  
    -> Backend detects type (text/number)
    -> Database search
    -> Return filtered list + pages
    -> DataTable renders results
```

- Filter Flow
```bash
User selects filters
    -> API call with multiple query params
    -> Backend builds dynamic SQL conditions
    -> Database returns filtered dataset
    -> DataTable re-renders
```

- Pagination Flow
  ```bash
  User clicks page 3
    -> API: /customers/fetch?page=3
    -> Backend calculates LIMIT + OFFSET
    -> Returns 10 records
    -> UI scrolls to table top
  ```

## ✅ Conclusion

- This architecture ensures:
- Clean separation of concerns
- High scalability
- Fast search/filter/sort performance
- Smooth UI rendering
- Maintainable code for future enhancements
