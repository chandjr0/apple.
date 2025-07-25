"use client";
import { motion } from "framer-motion";
import { Target, CheckCircle, Clock, DollarSign } from "lucide-react";

const campaigns = [
  { name: "Lanbena x Appledot", seller: "Lanbena", status: "Active", revenue: 24000, start: "2025-07-17", end: "2026-07-09" },
  { name: "Bella Kerepek X Appledot", seller: "Bella Kerepek", status: "Active", revenue: 14250, start: "2025-07-17", end: "2026-07-11" },
  { name: "Gadget x Appledot", seller: "Gadget Pro", status: "Pending", revenue: 18000, start: "2025-07-17", end: "2026-07-11" },
];

export default function CampaignsPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Campaigns</h1>
        <p className="text-gray-600 mt-2">Manage all campaigns in your TAP network, track their status and performance.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
            className="bg-white p-4 rounded-lg border border-gray-200 transition-all cursor-pointer flex items-center justify-between"
          >
            {i === 0 && (<><div><p className="text-sm text-gray-500">Total Campaigns</p><p className="text-2xl font-semibold text-gray-900">3</p></div><Target className="w-8 h-8 text-blue-600" /></>)}
            {i === 1 && (<><div><p className="text-sm text-gray-500">Active</p><p className="text-2xl font-semibold text-gray-900">2</p></div><CheckCircle className="w-8 h-8 text-green-600" /></>)}
            {i === 2 && (<><div><p className="text-sm text-gray-500">Pending</p><p className="text-2xl font-semibold text-gray-900">1</p></div><Clock className="w-8 h-8 text-orange-600" /></>)}
            {i === 3 && (<><div><p className="text-sm text-gray-500">Total Revenue</p><p className="text-2xl font-semibold text-gray-900">RM 56,250</p></div><DollarSign className="w-8 h-8 text-purple-600" /></>)}
          </motion.div>
        ))}
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Campaign List</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Seller</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Revenue (RM)</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Start</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">End</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {campaigns.map((c) => (
                <tr key={c.name}>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{c.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{c.seller}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{c.status}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">RM {c.revenue.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{c.start}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{c.end}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 