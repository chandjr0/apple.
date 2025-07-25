"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  MoreHorizontal,
  ArrowUpDown,
  Eye,
  BarChart3,
} from "lucide-react";
import { 
  sampleCreatorAnalytics, 
  formatCurrency, 
  formatNumber,
  formatDate 
} from "@/constants/constants";
import { cn } from "@/lib/utils";

export default function CreatorAnalyticsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("salesAmount");
  const [sortOrder, setSortOrder] = useState("desc");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [minSales, setMinSales] = useState(0);
  const [minViews, setMinViews] = useState(0);
  const [badge, setBadge] = useState("");
  const [level, setLevel] = useState("");
  const filtersRef = useRef(null);
  const badgeOptions = ["", "Fast growing", "Top performer", "Trending", "Engagement leader"];
  const levelOptions = ["", "LVL 3", "LVL 4", "LVL 5", "LVL 6", "LVL 7"];

  useEffect(() => {
    function handleClickOutside(event) {
      if (filtersRef.current && !filtersRef.current.contains(event.target)) {
        setFiltersOpen(false);
      }
    }
    if (filtersOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [filtersOpen]);

  const filteredCreators = sampleCreatorAnalytics.filter((creator) => {
    const salesOk = creator.salesAmount >= minSales;
    const viewsOk = creator.views >= minViews;
    const badgeOk = !badge || creator.badge === badge;
    const levelOk = !level || creator.level === level;
    const searchOk = searchQuery === "" ||
      creator.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.realName.toLowerCase().includes(searchQuery.toLowerCase());
    return salesOk && viewsOk && badgeOk && levelOk && searchOk;
  });

  const sortedCreators = [...filteredCreators].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    if (sortOrder === "desc") {
      return bValue - aValue;
    } else {
      return aValue - bValue;
    }
  });

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("desc");
    }
  };

  const SortIcon = ({ column }) => {
    if (sortBy !== column) {
      return <ArrowUpDown className="w-4 h-4 text-gray-500" />;
    }
    return (
      <ArrowUpDown className={cn(
        "w-4 h-4",
        sortOrder === "desc" ? "text-blue-600" : "text-blue-600 rotate-180"
      )} />
    );
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Creator Analytics</h1>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex items-center space-x-4">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search creators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
            />
          </div>
        </div>

        <div className="relative">
          <button
            className="px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 transition-colors flex items-center space-x-2 text-gray-700 font-medium"
            onClick={() => setFiltersOpen((v) => !v)}
            type="button"
          >
            <SlidersHorizontal className="w-4 h-4 text-gray-700" />
            <span>Filters</span>
          </button>
          {filtersOpen && (
            <div ref={filtersRef} className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-lg shadow-lg z-20 p-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Min Sales Amount (RM)</label>
                <input type="number" value={minSales} onChange={e => setMinSales(Number(e.target.value))} className="w-full px-2 py-1 border rounded text-gray-900 border-gray-300" min={0} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Min Views</label>
                <input type="number" value={minViews} onChange={e => setMinViews(Number(e.target.value))} className="w-full px-2 py-1 border rounded text-gray-900 border-gray-300" min={0} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Badge</label>
                <select value={badge} onChange={e => setBadge(e.target.value)} className="w-full px-2 py-1 border rounded text-gray-900 border-gray-300">
                  {badgeOptions.map(opt => <option key={opt} value={opt}>{opt || "Any"}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Level</label>
                <select value={level} onChange={e => setLevel(e.target.value)} className="w-full px-2 py-1 border rounded text-gray-900 border-gray-300">
                  {levelOptions.map(opt => <option key={opt} value={opt}>{opt || "Any"}</option>)}
                </select>
              </div>
              <button type="button" className="w-full mt-2 px-3 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 font-medium" onClick={() => { setMinSales(0); setMinViews(0); setBadge(""); setLevel(""); }}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Analytics Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Creator
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("salesAmount")}
                >
                  <div className="flex items-center space-x-1">
                    <span>Sales Amount (RM)</span>
                    <SortIcon column="salesAmount" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("views")}
                >
                  <div className="flex items-center space-x-1">
                    <span>Views</span>
                    <SortIcon column="views" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("clickThroughRate")}
                >
                  <div className="flex items-center space-x-1">
                    <span>Click-Through Rate (RM)</span>
                    <SortIcon column="clickThroughRate" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("engagementRate")}
                >
                  <div className="flex items-center space-x-1">
                    <span>Engagement Rate (RM)</span>
                    <SortIcon column="engagementRate" />
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  %
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  %
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedCreators.map((creator, index) => (
                <motion.tr
                  key={creator.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className=""
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-600">
                          {creator.realName.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {creator.username}
                        </div>
                        <div className="text-sm text-gray-500">
                          {creator.realName}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(creator.salesAmount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatNumber(creator.views)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(creator.clickThroughRate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(creator.engagementRate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {creator.percentage1}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {creator.percentage2}%
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
          className="bg-white p-4 rounded-lg border border-gray-200 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Sales</p>
              <p className="text-2xl font-semibold text-gray-900">
                {formatCurrency(sampleCreatorAnalytics.reduce((sum, creator) => sum + creator.salesAmount, 0))}
              </p>
            </div>
            <BarChart3 className="w-8 h-8 text-blue-600" />
          </div>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
          className="bg-white p-4 rounded-lg border border-gray-200 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Views</p>
              <p className="text-2xl font-semibold text-gray-900">
                {formatNumber(sampleCreatorAnalytics.reduce((sum, creator) => sum + creator.views, 0))}
              </p>
            </div>
            <Eye className="w-8 h-8 text-green-600" />
          </div>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
          className="bg-white p-4 rounded-lg border border-gray-200 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Creators</p>
              <p className="text-2xl font-semibold text-gray-900">
                {sampleCreatorAnalytics.length}
              </p>
            </div>
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-purple-600 font-semibold">C</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
          className="bg-white p-4 rounded-lg border border-gray-200 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg. Engagement</p>
              <p className="text-2xl font-semibold text-gray-900">
                {((sampleCreatorAnalytics.reduce((sum, creator) => sum + creator.percentage2, 0) / sampleCreatorAnalytics.length) || 0).toFixed(1)}%
              </p>
            </div>
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <span className="text-orange-600 font-semibold">%</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
} 