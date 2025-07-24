"use client";
import { Store, Plus, Search, SlidersHorizontal } from "lucide-react";

export default function SellerCampaignsPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Seller Campaigns</h1>
      </div>
      
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
        <Store className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Seller Campaign Management</h3>
        <p className="text-gray-500 mb-6">Manage campaigns from seller perspective.</p>
        
        <div className="flex items-center justify-center space-x-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Create Seller Campaign</span>
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Search className="w-4 h-4" />
            <span>Search Campaigns</span>
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
} 