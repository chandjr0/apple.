"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Heart,
  MessageSquare,
  Play,
  Grid3X3,
  List,
  SlidersHorizontal,
  ChevronDown,
  TrendingUp,
  Award,
  Zap,
} from "lucide-react";
import { sampleCreators } from "@/constants/constants";
import { cn } from "@/lib/utils";

export default function FindCreatorsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("list");
  const [sortBy, setSortBy] = useState("relevancy");
  const [filterType, setFilterType] = useState("creators");

  const filteredCreators = sampleCreators.filter((creator) => {
    return searchQuery === "" ||
      creator.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.realName.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getBadgeColor = (badge) => {
    switch (badge) {
      case "Fast growing":
        return "bg-green-100 text-green-800";
      case "Top performer":
        return "bg-blue-100 text-blue-800";
      case "Trending":
        return "bg-orange-100 text-orange-800";
      case "Engagement leader":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Find creators</h1>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        {/* Search Bar */}
        <div className="flex items-center space-x-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search names, products, hashtags, or keywords"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Heart className="w-4 h-4" />
            <span>Saved creators</span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center space-x-4">
          <button
            className={cn(
              "px-4 py-2 rounded-lg transition-colors",
              filterType === "creators" 
                ? "bg-gray-200 text-gray-900" 
                : "text-gray-600 hover:bg-gray-100"
            )}
            onClick={() => setFilterType("creators")}
          >
            Creators
          </button>
          <button
            className={cn(
              "px-4 py-2 rounded-lg transition-colors",
              filterType === "followers" 
                ? "bg-gray-200 text-gray-900" 
                : "text-gray-600 hover:bg-gray-100"
            )}
            onClick={() => setFilterType("followers")}
          >
            Followers
          </button>
          <button
            className={cn(
              "px-4 py-2 rounded-lg transition-colors",
              filterType === "performance" 
                ? "bg-gray-200 text-gray-900" 
                : "text-gray-600 hover:bg-gray-100"
            )}
            onClick={() => setFilterType("performance")}
          >
            Performance
          </button>
        </div>

        {/* Sort and View Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Sort by</span>
              <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50">
                <span className="text-sm">Relevancy</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              className={cn(
                "p-2 rounded-lg transition-colors",
                viewMode === "list" 
                  ? "bg-blue-100 text-blue-600" 
                  : "text-gray-400 hover:text-gray-600"
              )}
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              className={cn(
                "p-2 rounded-lg transition-colors",
                viewMode === "grid" 
                  ? "bg-blue-100 text-blue-600" 
                  : "text-gray-400 hover:text-gray-600"
              )}
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Creators Grid/List */}
      <div className={cn(
        "grid gap-4",
        viewMode === "list" ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      )}>
        {filteredCreators.map((creator, index) => (
          <motion.div
            key={creator.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Creator Header */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-600">
                      {creator.realName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900">{creator.username}</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {creator.level}
                      </span>
                    </div>
                    <div className="text-sm text-gray-500 mt-1">{creator.category}</div>
                    <div className="text-sm text-gray-500">{creator.demographics}</div>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-red-500">
                  <Heart className={cn("w-5 h-5", creator.isSaved && "fill-red-500 text-red-500")} />
                </button>
              </div>
              
              {/* Badge */}
              <div className="mt-3">
                <span className={cn(
                  "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
                  getBadgeColor(creator.badge)
                )}>
                  {creator.badge === "Fast growing" && <TrendingUp className="w-3 h-3 mr-1" />}
                  {creator.badge === "Top performer" && <Award className="w-3 h-3 mr-1" />}
                  {creator.badge === "Trending" && <Zap className="w-3 h-3 mr-1" />}
                  {creator.badge}
                </span>
              </div>
            </div>

            {/* Video Thumbnail */}
            <div className="relative">
              <div className="w-full h-32 bg-gray-200 flex items-center justify-center">
                <Play className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Stats */}
            <div className="p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-500">GMV</div>
                  <div className="font-medium text-gray-900">{creator.gmv}</div>
                </div>
                <div>
                  <div className="text-gray-500">Items sold</div>
                  <div className="font-medium text-gray-900">{creator.itemsSold}</div>
                </div>
                <div>
                  <div className="text-gray-500">Avg. video views</div>
                  <div className="font-medium text-gray-900">{creator.avgVideoViews}</div>
                </div>
                <div>
                  <div className="text-gray-500">Engagement rate</div>
                  <div className="font-medium text-gray-900">{creator.engagementRate}</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex items-center space-x-2">
                <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium">
                  Invite
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <MessageSquare className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCreators.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No creators found</h3>
          <p className="text-gray-500">Try adjusting your search criteria or filters.</p>
        </div>
      )}
    </div>
  );
} 