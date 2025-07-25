"use client";
import { Package, TrendingUp, BarChart3, Eye } from "lucide-react";
import { motion } from "framer-motion";

const sampleProducts = [
  { name: "Lanbena Serum", sales: 1200, views: 8500, conversion: 14.1, revenue: 24000 },
  { name: "Bella Kerepek", sales: 950, views: 6700, conversion: 12.5, revenue: 14250 },
  { name: "Gadget Pro Earbuds", sales: 600, views: 5400, conversion: 11.1, revenue: 18000 },
  { name: "Beauty Mask", sales: 400, views: 3200, conversion: 12.5, revenue: 8000 },
];

export default function AnalyticsProductPage() {
  const totalProducts = sampleProducts.length;
  const topProduct = sampleProducts.reduce((a, b) => (a.sales > b.sales ? a : b)).name;
  const totalSales = sampleProducts.reduce((sum, p) => sum + p.sales, 0);
  const avgPrice = (sampleProducts.reduce((sum, p) => sum + p.revenue, 0) / totalSales).toFixed(2);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Analytics Product</h1>
        <p className="text-gray-600 mt-2">Product analytics and performance insights for your affiliate business.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
            className="bg-white p-4 rounded-lg border border-gray-200 transition-all cursor-pointer flex items-center justify-between"
          >
            {i === 0 && (<><div><p className="text-sm text-gray-500">Total Products</p><p className="text-2xl font-semibold text-gray-900">{totalProducts}</p></div><Package className="w-8 h-8 text-blue-600" /></>)}
            {i === 1 && (<><div><p className="text-sm text-gray-500">Top Product</p><p className="text-lg font-semibold text-gray-900">{topProduct}</p></div><TrendingUp className="w-8 h-8 text-green-600" /></>)}
            {i === 2 && (<><div><p className="text-sm text-gray-500">Total Sales</p><p className="text-2xl font-semibold text-gray-900">{totalSales}</p></div><BarChart3 className="w-8 h-8 text-purple-600" /></>)}
            {i === 3 && (<><div><p className="text-sm text-gray-500">Avg. Price</p><p className="text-2xl font-semibold text-gray-900">RM {avgPrice}</p></div><Eye className="w-8 h-8 text-orange-600" /></>)}
          </motion.div>
        ))}
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Product Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Product Name</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Sales</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Views</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Conversion Rate</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Revenue (RM)</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sampleProducts.map((p) => (
                <tr key={p.name}>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{p.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{p.sales}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{p.views}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{p.conversion}%</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">RM {p.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 