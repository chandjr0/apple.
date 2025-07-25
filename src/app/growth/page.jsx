"use client";
import { motion } from "framer-motion";
import { TrendingUp, Target, Users, BarChart3 } from "lucide-react";

export default function GrowthCenterPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Growth Center</h1>
        <p className="text-gray-600 mt-2">Tools and insights to grow your affiliate business</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div
          whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
          className="bg-white p-6 rounded-lg border border-gray-200 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Growth Rate</p>
              <p className="text-2xl font-semibold text-gray-900">+24%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600" />
          </div>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
          className="bg-white p-6 rounded-lg border border-gray-200 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Creators</p>
              <p className="text-2xl font-semibold text-gray-900">156</p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
          className="bg-white p-6 rounded-lg border border-gray-200 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Success Rate</p>
              <p className="text-2xl font-semibold text-gray-900">89%</p>
            </div>
            <Target className="w-8 h-8 text-purple-600" />
          </div>
        </motion.div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-orange-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Growth Analytics</h3>
          <p className="text-gray-500 mb-6">This section will contain growth analytics and insights.</p>
        </div>
      </div>
    </div>
  );
} 