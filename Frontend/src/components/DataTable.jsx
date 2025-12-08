import { useEffect, useRef, useState } from "react";
import { Copy } from "lucide-react";
import toast from "react-hot-toast";

const DataTable = ({ searchQuery, filters, sortBy }) => {
  const [customers, setCustomers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const tableTopRef = useRef(null);

  const fetchCustomers = async (page, query = "") => {
    try {
      setLoading(true);

      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== "" && value !== null)
      );

      const hasSearch = searchQuery.trim() !== "";
      const hasFilters = Object.keys(cleanFilters).length > 0;
      console.log(hasSearch, hasFilters, sortBy);



      const query = new URLSearchParams({
        page,
        search: searchQuery || "",
        ...cleanFilters,
        sort: sortBy
      }).toString();

      // console.log(query);


      let url = (hasFilters || hasSearch || sortBy != "All")
        ? `https://sales-management-system-backend-iota.vercel.app/server/search/fetch?query=${query}&page=${page}`
        : `https://sales-management-system-backend-iota.vercel.app/server/customers/fetch?page=${page}`;

      const res = await fetch(url);
      const json = await res.json();

      // const data = (hasFilters || hasSearch) ? json?.data?.data || [] : json?.records || [];
      // const pages = (hasFilters || hasSearch) ? json?.data?.totalPages || 1 : json?.totalPages || 1;

      console.log(json);

      const data = json?.records || [];
      const pages = json?.totalPages || 1;

      console.log(data, pages);


      setCustomers(data);
      setTotalPages(pages);

      tableTopRef.current?.scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      console.error(err);
      setCustomers([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    setCurrentPage(1);
    const delayDebounce = setTimeout(() => {
      fetchCustomers(1, searchQuery);
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
    fetchCustomers(1, searchQuery);
  }, [filters, sortBy]);

  useEffect(() => {
    fetchCustomers(currentPage, searchQuery);
  }, [currentPage]);

  const renderPagination = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="bg-white relative">
      <div ref={tableTopRef}></div>


      {loading && (
        <div className="absolute inset-0 bg-white bg-opacity-50 flex justify-center z-10">
          <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 table-fixed">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Transaction ID</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Customer ID</th>
              <th className="px-4 py-3 text-left">Customer Name</th>
              <th className="px-4 py-3 text-left">Phone</th>
              <th className="px-4 py-3 text-left">Gender</th>
              <th className="px-4 py-3 text-left">Age</th>
              <th className="px-4 py-3 text-left">Product Category</th>
              <th className="px-4 py-3 text-left">Quantity</th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {customers.length === 0 && !loading && (
              <tr>
                <td colSpan={9} className="px-4 py-4 text-center text-gray-500">
                  No records found.
                </td>
              </tr>
            )}

            {customers.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-4 py-4">{row["Transaction ID"]}</td>
                <td className="px-4 py-4">{row.Date}</td>
                <td className="px-4 py-4">{row["Customer ID"]}</td>
                <td className="px-4 py-4">{row["Customer_Name"]}</td>
                <td className="px-4 py-4 flex items-center space-x-2">
                  <span>{row["Phone_Number"]}</span>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(row["Phone_Number"]);
                      toast.success("Phone number copied!");
                    }}
                    className="cursor-pointer text-gray-500 hover:text-gray-800"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </td>

                <td className="px-4 py-4">{row.Gender}</td>
                <td className="px-4 py-4">{row.Age}</td>
                <td className="px-4 py-4">{row["Product Category"]}</td>
                <td className="px-4 py-4 font-medium">{row.Quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      {totalPages > 1 && (
        <div className="px-4 py-3 flex items-center justify-center border-t border-gray-200 sm:px-6">
          <nav className="flex items-center space-x-2 mt-3 mb-3" aria-label="Pagination">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="cursor-pointer px-3 py-1 rounded text-gray-700 hover:bg-gray-100 disabled:text-gray-400"
            >
              ⏮ First
            </button>
            <button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}

              className="px-3 py-1 rounded text-gray-700 hover:bg-gray-100 disabled:text-gray-400 cursor-pointer"
            >
              ‹
            </button>
            {renderPagination().map((page, i) => (
              <button
                key={i}
                onClick={() => typeof page === "number" && setCurrentPage(page)}
                disabled={page === "..."}
                className={`cursor-pointer px-3 py-1 rounded min-w-[2rem] ${page === currentPage
                  ? "bg-blue-600 text-white"
                  : page === "..."
                    ? "text-gray-400 cursor-default"
                    : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="cursor-pointer px-3 py-1 rounded text-gray-700 hover:bg-gray-100 disabled:text-gray-400"
            >
              ›
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="cursor-pointer px-3 py-1 rounded text-gray-700 hover:bg-gray-100 disabled:text-gray-400"
            >
              Last ⏭
            </button>
          </nav>
        </div>
      )}
    </div>
  );
};

export default DataTable;
