"use client";
import { motion } from "framer-motion";
import { Users, CheckCircle, Clock } from "lucide-react";

const sellers = [
  { name: "Lanbena", email: "lanbena@sellers.com", status: "Active", joined: "2024-01-15" },
  { name: "Bella Kerepek", email: "bella@sellers.com", status: "Active", joined: "2024-03-20" },
  { name: "Gadget Pro", email: "gadget@sellers.com", status: "Pending", joined: "2024-06-10" },
];

export default function SellersPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Sellers</h1>
        <p className="text-gray-600 mt-2">Manage and review all sellers in your affiliate network.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
            className="bg-white p-4 rounded-lg border border-gray-200 transition-all cursor-pointer flex items-center justify-between"
          >
            {i === 0 && (<><div><p className="text-sm text-gray-500">Total Sellers</p><p className="text-2xl font-semibold text-gray-900">3</p></div><Users className="w-8 h-8 text-blue-600" /></>)}
            {i === 1 && (<><div><p className="text-sm text-gray-500">Active</p><p className="text-2xl font-semibold text-gray-900">2</p></div><CheckCircle className="w-8 h-8 text-green-600" /></>)}
            {i === 2 && (<><div><p className="text-sm text-gray-500">Pending Approval</p><p className="text-2xl font-semibold text-gray-900">1</p></div><Clock className="w-8 h-8 text-orange-600" /></>)}
          </motion.div>
        ))}
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Seller List</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Joined</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sellers.map((s) => (
                <tr key={s.name}>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{s.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{s.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{s.status}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{s.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 