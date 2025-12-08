import { useEffect, useState } from "react";

const k = "Age Range";
const FilterBar = ({ filters, setFilters, sortBy, setSortBy }) => {
  const [options, setOptions] = useState({});

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const res = await fetch('http://localhost:3000/server/customers/filters/options');
        const data = await res.json();
        console.log(data);

        setOptions(data);
      } catch (err) {
        console.error("Failed to fetch filter options:", err);
      }
    };
    fetchOptions();
  }, []);

  const handleChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex flex-wrap items-center gap-3">
        {/* Filter dropdowns */}
        {Object.keys(filters).map((key) => (
          key !== k && (
            <div key={key} className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">{key}</label>
            <select
              value={filters[key]}
              onChange={(e) => handleChange(key, e.target.value)}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 max-h-40 overflow-y-auto"
            >
              <option value="">All</option>
              {options[key]?.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          )
        ))}

        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Age Range</label>
          <select
            value={filters[k]}
            onChange={(e) => handleChange("Age Range", e.target.value)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 max-h-40 overflow-y-auto"
          >
            <option value="">All</option>
            {/* {options[key]?.map((opt) => ( */}
            <option value="10-20">10-20</option>
            <option value="21-30">21-30</option>
            <option value="31-40">31-40</option>
            <option value="41-50">41-50</option>
            <option value="51-60">51-60</option>
            <option value="61-70">61-70</option>
            <option value="71-80">71-80</option>
            <option value="81-90">81-90</option>
            <option value="91-100">91-100</option>
            <option value="101-110">101-110</option>
            {/* ))} */}
          </select>
        </div>

        <div className="flex-1" />

        {/* Sorting */}
        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Sort By</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All</option>
            <option value="Customer-Name-Asc">Customer Name (A-Z)</option>
            <option value="Customer-Name-Desc">Customer Name (Z-A)</option>
            <option value="Date-New">Date (Newest)</option>
            <option value="Date-Old">Date (Oldest)</option>
            <option value="Lower-Quantity">Lower Quantity</option>
            <option value="Higher-Quantity">Higher Quantity</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
