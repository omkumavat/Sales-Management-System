# 📊 Sales Management System

- A full-stack sales data management platform built using React (Vite) on the frontend and Node.js + Express + PostgreSQL/Supabase on the backend.
- It provides real-time search, filtering, sorting, pagination, and analytics for handling millions of customer records.

## 🚀 Features

### ✅ Frontend
- Responsive dashboard with TailwindCSS
- Real-time search with debouncing
- Multi-filter system (Date, Gender, Age, Region, Category, Tags, Payment Method)
- Server-side sorting
- Custom pagination with sliding window (maxVisiblePages = 5)
- Modular components (DataTable, SearchBar, Sidebar)
- Smooth and optimized rendering for large data

### ✅ Backend
- High-performance APIs using PostgreSQL / Supabase
- Full-text search with auto-detection (text → names, digits → phone)
- Multi-filter query builder
- Reliable sorting (Name, Date, Quantity)
- Optimized LIMIT + OFFSET pagination
- Secure server with CORS + Helmet
- Clean MVC-like structure with Controllers, Routes, Services

## 🛠️ Tech Stack

### Frontend
- React.js (Vite)
- TailwindCSS
- Fetch API
- React Hooks

### Backend
- Node.js
- Express.js
- PostgreSQL / Supabase
- Supabase JS Client
- Dotenv
- CORS

## 🔍 Search Implementation

- User types in search bar → frontend sends ?query= after debounce
- If query contains digits → search phone numbers
- If query contains letters → search names using ILIKE
- Pagination always resets to page 1
- Backend returns:
```bash
{
  data: [...records],
  totalPages,
  currentPage
}
```

## 🎛️ Filter Implementation 

- Supports filters on:
   - Date
   - Gender
   - Age Range
   - Region
   - Product Category
   - Tags
   - Payment Method
- All filters are optional and combined dynamically.
- Works seamlessly with search + sort + pagination.

## 📁 Sorting Implementation

- Sort options include:
    - Customer Name (A–Z / Z–A)
    - Date (Newest / Oldest)
    - Quantity (High / Low)
- Sorting is processed after search+filter but before pagination.

## 📄 Pagination Implementation

- Default page size: 10 records
- Custom pagination UI (Frontend)
- Backend uses LIMIT + OFFSET
- Works for:
   - Normal fetch
   - Search results
   - Filtered results
   - Sorted results

## 📚 Future Enhancements 

- JWT Authentication
- Role-based access (Admin / Staff)
- Export CSV / Excel
- Charts (Sales by region, category, date)
- AI-based insights (top customers, anomalies)

## Conclusion

- This system is built to handle large-scale customer and transaction datasets with high performance and clean UI, combining a modern React frontend with a robust Node.js backend.
