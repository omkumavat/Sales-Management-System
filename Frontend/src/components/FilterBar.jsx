const FilterBar = () => {
  const filters = [
    { label: 'Customer Region', icon: '🔄' },
    { label: 'Gender', icon: '▼' },
    { label: 'Age Range', icon: '▼' },
    { label: 'Product Category', icon: '▼' },
    { label: 'Tags', icon: '▼' },
    { label: 'Payment Method', icon: '▼' },
    { label: 'Date', icon: '▼' }
  ];

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex flex-wrap items-center gap-3">
        {filters.map((filter, index) => (
          <button
            key={index}
            className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <span>{filter.label}</span>
            <span className="ml-2 text-xs">{filter.icon}</span>
          </button>
        ))}

        <div className="flex-1" />

        <button className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500">
          <span>Sort by: Customer Name (A-Z)</span>
          <span className="ml-2 text-xs">▼</span>
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
