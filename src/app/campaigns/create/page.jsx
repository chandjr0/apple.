"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Save, X } from "lucide-react";
import Link from "next/link";

export default function CreateCampaignPage() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    registrationStart: "",
    registrationEnd: "",
    campaignStart: "",
    campaignEnd: "",
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getCharacterCount = (field) => {
    const limits = {
      name: 50,
      description: 1000
    };
    return `${formData[field].length}/${limits[field]}`;
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link 
          href="/campaigns/my"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Link>
        <h1 className="text-2xl font-semibold text-gray-900">Create campaign</h1>
        <p className="text-gray-600 mt-2">Basic information</p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <form className="space-y-6">
          {/* Campaign Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Campaign name
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Please enter"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                maxLength={50}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
                {getCharacterCount("name")}
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <div className="relative">
              <textarea
                placeholder="Please enter"
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                maxLength={1000}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <span className="absolute bottom-3 right-3 text-sm text-gray-500">
                {getCharacterCount("description")}
              </span>
            </div>
          </div>

          {/* Registration Period */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Registration period
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <label className="block text-xs text-gray-500 mb-1">Start date</label>
                <div className="relative">
                  <input
                    type="date"
                    value={formData.registrationStart}
                    onChange={(e) => handleInputChange("registrationStart", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>
              <div className="relative">
                <label className="block text-xs text-gray-500 mb-1">End date</label>
                <div className="relative">
                  <input
                    type="date"
                    value={formData.registrationEnd}
                    onChange={(e) => handleInputChange("registrationEnd", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Campaign Period */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Campaign period
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <label className="block text-xs text-gray-500 mb-1">Start date</label>
                <div className="relative">
                  <input
                    type="date"
                    value={formData.campaignStart}
                    onChange={(e) => handleInputChange("campaignStart", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>
              <div className="relative">
                <label className="block text-xs text-gray-500 mb-1">End date</label>
                <div className="relative">
                  <input
                    type="date"
                    value={formData.campaignEnd}
                    onChange={(e) => handleInputChange("campaignEnd", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Seller Information Section */}
          <div className="pt-6 border-t border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Seller information</h3>
            {/* Additional seller fields would go here */}
          </div>
        </form>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 flex space-x-3">
        <button className="w-14 h-14 bg-gray-600 text-white rounded-full shadow-lg hover:bg-gray-700 transition-colors flex items-center justify-center">
          <X className="w-6 h-6" />
        </button>
        <button className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
          <Save className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
} 