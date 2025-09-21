import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import StatsCard from '../components/StatsCard';
import ChartCard from '../components/ChartCard';
import DataTable from '../components/DataTable';
import { 
  dashboardStats, 
  projectionsData, 
  revenueData, 
  topProducts, 
  locationRevenue, 
  salesChannels 
} from '../data/mockData';

const Dashboard: React.FC = () => {
  const productColumns = [
    { key: 'name', label: 'Name' },
    { key: 'price', label: 'Price', render: (value: number) => `$${value.toFixed(2)}` },
    { key: 'quantity', label: 'Quantity' },
    { key: 'amount', label: 'Amount', render: (value: number) => `$${value.toLocaleString()}` }
  ];

  const locationColumns = [
    { key: 'location', label: 'Location' },
    { key: 'revenue', label: 'Revenue', render: (value: number) => `${value}K` }
  ];

  return (
    <motion.div 
      className="p-4 md:p-6 space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Row 1: Left half - 4 stats cards (2x2), Right half - Projections chart */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {/* Left half - 4 stats cards in 2x2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StatsCard
            title="Customers"
            value={dashboardStats.customers.value}
            change={dashboardStats.customers.change}
            trend={dashboardStats.customers.trend}
            className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800"
          />
          <StatsCard
            title="Orders"
            value={dashboardStats.orders.value}
            change={dashboardStats.orders.change}
            trend={dashboardStats.orders.trend}
          />
          <StatsCard
            title="Revenue"
            value={`$${dashboardStats.revenue.value}`}
            change={dashboardStats.revenue.change}
            trend={dashboardStats.revenue.trend}
          />
          <StatsCard
            title="Growth"
            value={`${dashboardStats.growth.value}%`}
            change={dashboardStats.growth.change}
            trend={dashboardStats.growth.trend}
            className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800"
          />
        </div>

        {/* Right half - Projections chart */}
        <ChartCard title="Projections vs Actuals">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={projectionsData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </motion.div>

      {/* Row 2: Left half - Revenue chart, Right half - Revenue by Location */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {/* Left half - Revenue chart */}
        <ChartCard title="Revenue">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="current" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="Current Week $58,211"
              />
              <Line 
                type="monotone" 
                dataKey="previous" 
                stroke="#8b5cf6" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Previous Week $68,768"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Right half - Revenue by Location */}
        <ChartCard title="Revenue by Location">
          <div className="space-y-4">
            <div className="w-full h-32 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-2 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold">🌍</span>
                </div>
                <p className="text-xs text-muted-foreground">World Map</p>
              </div>
            </div>
            <div className="relative">
              <DataTable columns={locationColumns} data={locationRevenue} />
            </div>
          </div>
        </ChartCard>
      </motion.div>

      {/* Row 3: Left half - Top Selling Products, Right half - Total Sales */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {/* Left half - Top Selling Products */}
        <ChartCard title="Top Selling Products">
          <div className="overflow-x-auto">
            <DataTable columns={productColumns} data={topProducts} />
          </div>
        </ChartCard>

        {/* Right half - Total Sales */}
        <ChartCard title="Total Sales">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-full max-w-xs">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={salesChannels}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {salesChannels.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full space-y-2">
              {salesChannels.map((channel, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: channel.color }}
                    />
                    <span>{channel.name}</span>
                  </div>
                  <span className="font-medium">${channel.value}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
