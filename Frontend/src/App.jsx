import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import StatsCards from './components/StatsCards';
import DataTable from './components/DataTable';
import { Toaster } from "react-hot-toast";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    "Customer Region": "",
    "Gender": "",
    "Age Range": "",
    "Product Category": "",
    "Tags": "",
    "Payment Method": "",
    "Date": ""
  });
  const [sortBy, setSortBy] = useState("All"); 

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    
    <div className="flex h-screen bg-gray-100 overflow-hidden">
       <Toaster position="top-right" />
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={toggleSidebar} onSearch={setSearchQuery} />
        <FilterBar
          filters={filters}
          setFilters={setFilters}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        <div className="flex-1 overflow-y-auto">
          <StatsCards filters={filters} searchQuery={searchQuery} />
          <DataTable
            searchQuery={searchQuery}
            filters={filters}
            sortBy={sortBy}
          />
        </div>
      </div>
    </div>
  );
}

export default App;