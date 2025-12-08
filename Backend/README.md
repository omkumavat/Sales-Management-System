# Sales Management System Backend

## 1. Overview

- This backend provides high-performance APIs for managing and querying customer transaction data.
- It supports full-text search, filtering, sorting, and server-side pagination with optimized PostgreSQL queries.
- The system is designed for large datasets (1M+ rows) and returns responses in a structured, frontend-friendly format.

## 2. Tech Stack

- Node.js – Runtime
- Express.js – Server framework
- PostgreSQL / Supabase – Database
- Supabase JS Client – Query interface
- Dotenv – Environment configuration
- CORS + Helmet – Security middleware

## 3. Search Implementation Summary

- Search works on Customer_Name (text) and Phone_Number (numeric).
- If the query contains digits, the system automatically searches phone numbers.
- If the query contains text, the search applies case-insensitive matching using ILIKE.
- Backend returns: 
  - ``` data ``` (matching records)
  - ``` totalPages ``` (based on match count / 10)
- Search results always reset pagination to page 1. 

## 4. Filter Implementation Summary

- Filters can be applied on:
   - **Date**
   - **Gender**
   - **Product Category**
   - **Age range**
   - **Customer Region**
   - **Product Category**
   - **Tags**
   - **Payment Method**
 - All filters are optional and dynamically combined using PostgreSQL .gte, .lte, .eq, and .in() queries.
 - Filtering is integrated with pagination and sorting.

## 5. Sorting Implementation Summary

- Supports server-side sorting on:
    - **Customer Name (A-Z)**
    - **ustomer Name (Z-A)**
    - **Date (Newest)**
    - **Date (Oldest)**
    - **Lower Quantity**
    - **Higher Quantity**
 - Uses parameterized sorting (sortBy, order = asc/desc).
 - Sorting is applied after search/filter conditions but before pagination.

## 6. Pagination Implementation Summary

- Pagination implemented using LIMIT and OFFSET.
- Default page size: 10 records per request.
- API accepts ?page=1,2,3… from frontend.
- Backend computes:
   - **totalRecords**
   - **totalPages**
   - **currentPage**
- Ensures stable pagination for both:
   - Normal fetch
   - Search results
   - Filtered results

## 7. Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/omkumavat/Sales-Management-System
cd Backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment
```bash
SUPABASE_URL=your_url
SUPABASE_KEY=your_service_role_key
```

### 4. Start the server
```bash
npm start
```

### 5. Folder Structure
```bash
Backend/
 ├── Controller/
 │    ├── loadDataPage.js
 │    ├── Search.js
 ├── Database/
 │    ├── database.js
 ├── Routes/
 │    ├── Customer.js
 │    ├── Search.js
 ├── Services/
 │    ├── loadDataPage.js
 │    ├── Search.js
 │
 ├── index.js
 └── .env
```

## 5. API Endpoints

| Method | Endpoint                         | Description           |
|--------|----------------------------------|-----------------------|
| GET    | `/customers/fetch?page=1`        | Paginated customer list|
| GET    | `/search/fetch?query=John`       | Search, Filter and Sort |
| GET    | `/customers/filters/options`     | Filter Options        |
| GET    | `/customers/stats`               | Stats Cards           |


