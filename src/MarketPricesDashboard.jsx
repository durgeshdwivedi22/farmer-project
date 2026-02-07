import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FiFilter, FiSearch, FiArrowUp, FiArrowDown, FiBell } from 'react-icons/fi';
import MarketPricesHeader from './MarketPricesHeader';

// Mock Data
const mockChartData = [
  { name: 'Jan', price: 2200 }, { name: 'Feb', price: 2250 },
  { name: 'Mar', price: 2180 }, { name: 'Apr', price: 2300 },
  { name: 'May', price: 2400 }, { name: 'Jun', price: 2450 },
];

const commodities = [
  { id: 1, name: 'Wheat', price: '₹2,450', change: '+1.2%', trend: 'up' },
  { id: 2, name: 'Rice (Basmati)', price: '₹6,800', change: '-0.5%', trend: 'down' },
  { id: 3, name: 'Maize', price: '₹2,100', change: '+0.8%', trend: 'up' },
  { id: 4, name: 'Onion', price: '₹1,800', change: '-2.1%', trend: 'down' },
];

const MarketPricesDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <MarketPricesHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0 space-y-6">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4 text-green-700 font-bold border-b pb-2">
                <FiFilter /> <span>Filters</span>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-semibold text-gray-700">Commodity</label>
                  <select className="w-full mt-1 p-2 border rounded-md text-sm bg-gray-50">
                    <option>Wheat</option>
                    <option>Rice</option>
                    <option>Cotton</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700">Duration</label>
                  <div className="flex gap-2 mt-1">
                    <button className="flex-1 py-1 text-xs bg-green-600 text-white rounded">6M</button>
                    <button className="flex-1 py-1 text-xs bg-gray-100 text-gray-600 rounded">1Y</button>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-6">
            {/* Chart Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Price Trend (Wheat)</h2>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockChartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                    <Tooltip />
                    <Line type="monotone" dataKey="price" stroke="#16a34a" strokeWidth={3} dot={{r: 4}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-800">Live Rates</h3>
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" placeholder="Search..." className="pl-9 pr-4 py-1.5 text-sm border rounded-lg bg-gray-50" />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-gray-600">
                    <tr>
                      <th className="px-6 py-3">Commodity</th>
                      <th className="px-6 py-3">Price</th>
                      <th className="px-6 py-3">Change</th>
                      <th className="px-6 py-3">Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {commodities.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-6 py-3 font-medium">{item.name}</td>
                        <td className="px-6 py-3">{item.price}</td>
                        <td className={`px-6 py-3 font-bold ${item.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>{item.change}</td>
                        <td className="px-6 py-3">
                          {item.trend === 'up' ? <FiArrowUp className="text-green-600" /> : <FiArrowDown className="text-red-600" />}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default MarketPricesDashboard;