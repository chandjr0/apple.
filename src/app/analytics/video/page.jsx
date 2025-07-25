"use client";
import { Play } from "lucide-react";

export default function AnalyticsVideoPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Analytics Video</h1>
        <p className="text-gray-600 mt-2">Video analytics and performance tracking for your affiliate business.</p>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Play className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Video Analytics</h3>
          <p className="text-gray-500 mb-6">This section will display video analytics and performance insights. (Coming soon)</p>
        </div>
      </div>
    </div>
  );
} 