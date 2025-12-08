# Sales Management System Frontend

## 1. Overview

- This frontend is a React-based dashboard for displaying customer transaction data with real-time search, sorting, filtering, and server-side pagination.
- It communicates with the backend APIs efficiently and renders large datasets smoothly using optimized components.
- The UI is fully responsive and built with TailwindCSS for a clean and modern interface.

## 2. Tech Stack

- React.js (Vite) – Frontend framework
- TailwindCSS – Styling
- Custom Components – SearchBar, DataTable, Sidebar, Header
- REST API – Communication with Node/Express backend
- Fetch API – API requests
- React Hooks – useState, useEffect, useRef

## 3. Search Implementation Summary

- A separate SearchBar component emits search text to the parent.
- Search triggers automatically on every keystroke using debouncing.
- If the search query is empty → normal API call is used.
- If the search query contains text/numbers → search API is called.
- Search always resets pagination to page 1.
- DataTable updates UI immediately with the filtered records.

## 4. Filter Implementation Summary

- Users can filter by:
   - **Date**
   - **Gender**
   - **Product Category**
   - **Age range**
   - **Customer Region**
   - **Product Category**
   - **Tags**
   - **Payment Method**
- Filters are sent to the backend via query parameters.
- Combined with search + sorting + pagination.
- DataTable re-renders automatically when filters change.

## 5. Sorting Implementation Summary

- Sorting options (Name, Date, Quantity) are available in table headers or dropdowns.
- On click, DataTable sends:
   - ```sortBy```
   - ```order (asc/desc)```
- Sorted results are fetched from backend before pagination.
- Sorting works together with search and filters.

## 6. Pagination Implementation Summary

- Custom pagination built manually (no external library).
- Supports:
   - First
   - Previous
   - Page numbers
   - Next
   - Last
- Automatically adapts using a maxVisiblePages = 5 sliding window.
- Updates data from backend on each page click:
```bash
/customers/fetch?page=2
/search/fetch/?query=John&page=1
```
- Smooth scrolling to table top after page change.
- Works in both search and non-search mode.

## 7. Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/omkumavat/Sales-Management-System
cd Frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```

### 4. Configure Backend URL
- Inside your API service files / environment:
```bash
http://localhost:3000
```

### 5. Folder Structure
```bash
src/
 ├── components/
 │    ├── Sidebar.jsx
 │    ├── SearchBar.jsx
 │    ├── DataTable.jsx
 │    ├── Sidebar.jsx
 │    ├── Header.jsx
 │
 ├── App.jsx
 └── main.jsx
```
