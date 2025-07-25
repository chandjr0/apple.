"use client";
import { motion } from "framer-motion";
import { Users, CheckCircle, Clock, TrendingUp } from "lucide-react";

const creators = [
  { name: "Sarah Chen", level: "LVL 5", status: "Active", joined: "2024-01-15" },
  { name: "Mike Rodriguez", level: "LVL 4", status: "Active", joined: "2024-03-20" },
  { name: "Emma Wilson", level: "LVL 3", status: "Pending", joined: "2024-06-10" },
];

export default function CreatorsPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Creators</h1>
        <p className="text-gray-600 mt-2">Manage all creators in your MCN network, track their status and onboarding.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
            className="bg-white p-4 rounded-lg border border-gray-200 transition-all cursor-pointer flex items-center justify-between"
          >
            {i === 0 && (<><div><p className="text-sm text-gray-500">Total Creators</p><p className="text-2xl font-semibold text-gray-900">3</p></div><Users className="w-8 h-8 text-blue-600" /></>)}
            {i === 1 && (<><div><p className="text-sm text-gray-500">Active</p><p className="text-2xl font-semibold text-gray-900">2</p></div><CheckCircle className="w-8 h-8 text-green-600" /></>)}
            {i === 2 && (<><div><p className="text-sm text-gray-500">Pending</p><p className="text-2xl font-semibold text-gray-900">1</p></div><Clock className="w-8 h-8 text-orange-600" /></>)}
            {i === 3 && (<><div><p className="text-sm text-gray-500">Avg. Level</p><p className="text-2xl font-semibold text-gray-900">LVL 4</p></div><TrendingUp className="w-8 h-8 text-purple-600" /></>)}
          </motion.div>
        ))}
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Creator List</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Level</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Joined</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {creators.map((c) => (
                <tr key={c.name}>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{c.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{c.level}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{c.status}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{c.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 