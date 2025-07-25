"use client";
import { FileText, BarChart3, Calendar, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const sampleReports = [
  { name: "Monthly Sales Report", createdBy: "Admin", date: "2025-07-01", metrics: "Sales, Revenue, Growth", status: "Completed" },
  { name: "Top Creators Q2", createdBy: "Sarah Chen", date: "2025-06-15", metrics: "Creators, Sales, Engagement", status: "Completed" },
  { name: "Product Conversion", createdBy: "Mike Rodriguez", date: "2025-06-10", metrics: "Products, Conversion Rate", status: "Completed" },
  { name: "Engagement Trends", createdBy: "Admin", date: "2025-05-30", metrics: "Engagement, Views", status: "Completed" },
];

export default function AnalyticsCustomReportPage() {
  const totalReports = sampleReports.length;
  const lastGenerated = sampleReports[0].date;
  const mostUsedMetric = "Sales";

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Analytics Custom Report</h1>
        <p className="text-gray-600 mt-2">Generate and review custom analytics reports for your affiliate business.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
            className="bg-white p-4 rounded-lg border border-gray-200 transition-all cursor-pointer flex items-center justify-between"
          >
            {i === 0 && (<><div><p className="text-sm text-gray-500">Total Reports</p><p className="text-2xl font-semibold text-gray-900">{totalReports}</p></div><FileText className="w-8 h-8 text-blue-600" /></>)}
            {i === 1 && (<><div><p className="text-sm text-gray-500">Last Generated</p><p className="text-lg font-semibold text-gray-900">{lastGenerated}</p></div><Calendar className="w-8 h-8 text-green-600" /></>)}
            {i === 2 && (<><div><p className="text-sm text-gray-500">Most Used Metric</p><p className="text-lg font-semibold text-gray-900">{mostUsedMetric}</p></div><BarChart3 className="w-8 h-8 text-purple-600" /></>)}
          </motion.div>
        ))}
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Custom Reports</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Report Name</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Created By</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Metrics</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sampleReports.map((r) => (
                <tr key={r.name}>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{r.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{r.createdBy}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{r.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{r.metrics}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" /> {r.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 