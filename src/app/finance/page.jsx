"use client";
import { motion } from "framer-motion";
import { DollarSign, TrendingUp, BarChart3, PieChart } from "lucide-react";

export default function FinancePage() {
  return (
    <div className="p-4 lg:p-6">
      <div className="mb-4 lg:mb-6">
        <h1 className="text-xl lg:text-2xl font-semibold text-gray-900">
          Finance
        </h1>
        <p className="text-gray-600 mt-2 text-sm lg:text-base">
          Track your financial performance and earnings
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-4 lg:mb-6">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{
              scale: 1.03,
              boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
              borderColor: "#2563eb",
            }}
            className="bg-white p-4 lg:p-6 rounded-lg border border-gray-200 transition-all cursor-pointer flex items-center justify-between"
          >
            {i === 0 && (
              <>
                <div>
                  <p className="text-xs lg:text-sm text-gray-500">
                    Total Revenue
                  </p>
                  <p className="text-lg lg:text-2xl font-semibold text-gray-900">
                    RM 125,430
                  </p>
                </div>
                <DollarSign className="w-6 h-6 lg:w-8 lg:h-8 text-green-600" />
              </>
            )}
            {i === 1 && (
              <>
                <div>
                  <p className="text-xs lg:text-sm text-gray-500">This Month</p>
                  <p className="text-lg lg:text-2xl font-semibold text-gray-900">
                    RM 23,450
                  </p>
                </div>
                <TrendingUp className="w-6 h-6 lg:w-8 lg:h-8 text-blue-600" />
              </>
            )}
            {i === 2 && (
              <>
                <div>
                  <p className="text-xs lg:text-sm text-gray-500">Pending</p>
                  <p className="text-lg lg:text-2xl font-semibold text-gray-900">
                    RM 8,920
                  </p>
                </div>
                <BarChart3 className="w-6 h-6 lg:w-8 lg:h-8 text-orange-600" />
              </>
            )}
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4 lg:p-6">
        <div className="text-center py-8 lg:py-12">
          <div className="w-12 h-12 lg:w-16 lg:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <PieChart className="w-6 h-6 lg:w-8 lg:h-8 text-green-600" />
          </div>
          <h3 className="text-base lg:text-lg font-medium text-gray-900 mb-2">
            Financial Analytics
          </h3>
          <p className="text-gray-500 mb-6 text-sm lg:text-base">
            This section will contain detailed financial reports and analytics.
          </p>
        </div>
      </div>
    </div>
  );
}
