import { useEffect, useState } from "react";

const StatsCards = () => {
  const [statsData, setStatsData] = useState({
    totalUnits: 0,
    totalRevenue: 0,
    totalDiscount: 0
  });

  useEffect(() => {
    const fetchStats = async () => {  
      try {
        const res = await fetch('https://sales-management-system-backend-iota.vercel.app/server/customers/stats'); // your API endpoint
        if (!res.ok) throw new Error('Failed to fetch stats');

        const data = await res.json();

        // expected response:
        // { totalUnits: number, totalRevenue: number, totalDiscount: number }
        setStatsData(data)
      } catch (err) {
        console.error('Error fetching stats:', err);
        return { totalUnits: 0, totalRevenue: 0, totalDiscount: 0 };
      }
    };
   fetchStats()
  }, []);

  const stats = [
    {
      label: 'Total units sold',
      value: statsData?.totalUnits,
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      borderColor: 'border-blue-200'
    },
    {
      label: 'Total revenue',
      value: `$${statsData?.totalRevenue.toLocaleString()}`,
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
      borderColor: 'border-green-200'
    },
    {
      label: 'Total Discount',
      value: `$${statsData?.totalDiscount.toLocaleString()}`,
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-700',
      borderColor: 'border-yellow-200',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <div className="px-4 py-4 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`${stat.bgColor} ${stat.borderColor} border rounded-lg p-4 transition-all hover:shadow-md`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</p>
              </div>
              {stat.icon && (
                <div className={`${stat.textColor}`}>
                  {stat.icon}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsCards;
