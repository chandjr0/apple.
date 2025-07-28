"use client";
import { useState, useEffect, useRef } from "react";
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
  User,
  Mail,
  Calendar,
  BarChart3,
  Eye,
  Send,
  CheckCircle,
} from "lucide-react";
import { sampleCreators } from "@/constants/constants";
import { cn } from "@/lib/utils";
import Modal from "@/components/ui/Modal";

export default function FindCreatorsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("list");
  const [sortBy, setSortBy] = useState("relevancy");
  const [filterType, setFilterType] = useState("creators");
  const [selectedCreator, setSelectedCreator] = useState(null);
  const [showCreatorModal, setShowCreatorModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [creatorToInvite, setCreatorToInvite] = useState(null);
  const [inviteMessage, setInviteMessage] = useState("");
  const [savedCreators, setSavedCreators] = useState(new Set());
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const sortDropdownRef = useRef(null);
  const sortOptions = [
    { value: "relevancy", label: "Relevancy" },
    { value: "followers", label: "Followers" },
    { value: "performance", label: "Performance" },
    { value: "name", label: "Name" },
  ];

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        sortDropdownRef.current &&
        !sortDropdownRef.current.contains(event.target)
      ) {
        setSortDropdownOpen(false);
      }
    }
    if (sortDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [sortDropdownOpen]);

  // Sorting logic
  const sortedCreators = [...sampleCreators].sort((a, b) => {
    if (sortBy === "followers") {
      // Remove non-numeric chars and compare
      const aFollowers = parseFloat(
        a.demographics.split(",")[0].replace(/[^\d.]/g, "")
      );
      const bFollowers = parseFloat(
        b.demographics.split(",")[0].replace(/[^\d.]/g, "")
      );
      return bFollowers - aFollowers;
    } else if (sortBy === "performance") {
      return b.level > a.level ? 1 : -1;
    } else if (sortBy === "name") {
      return a.realName.localeCompare(b.realName);
    }
    // Default: relevancy (no-op)
    return 0;
  });

  const filteredCreators = sortedCreators.filter((creator) => {
    return (
      searchQuery === "" ||
      creator.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.realName.toLowerCase().includes(searchQuery.toLowerCase())
    );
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

  const toggleSaved = (creatorId) => {
    const newSaved = new Set(savedCreators);
    if (newSaved.has(creatorId)) {
      newSaved.delete(creatorId);
    } else {
      newSaved.add(creatorId);
    }
    setSavedCreators(newSaved);
  };

  const handleInvite = (creator) => {
    setCreatorToInvite(creator);
    setInviteMessage(
      `Hi ${creator.realName}! I'd love to collaborate with you on our upcoming campaigns. Your content style perfectly matches our brand. Would you be interested in discussing a partnership?`
    );
    setShowInviteModal(true);
  };

  const sendInvite = () => {
    if (creatorToInvite && inviteMessage.trim()) {
      // In a real app, this would send the invitation
      console.log(
        "Sending invite to:",
        creatorToInvite.username,
        "Message:",
        inviteMessage
      );
      setShowInviteModal(false);
      setCreatorToInvite(null);
      setInviteMessage("");
    }
  };

  return (
    <div className="p-4 lg:p-6">
      {/* Header */}
      <div className="mb-4 lg:mb-6">
        <h1 className="text-xl lg:text-2xl font-semibold text-gray-900">
          Find creators
        </h1>
      </div>

      {/* Search and Filters */}
      <div className="mb-4 lg:mb-6 space-y-4">
        {/* Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center space-y-3 lg:space-y-0 lg:space-x-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
              <input
                type="text"
                placeholder="Search creators..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
              />
            </div>
          </div>
          <button
            className={`w-full lg:w-auto px-4 py-2 border border-gray-300 rounded-lg transition-colors flex items-center justify-center lg:justify-start space-x-2 ${
              savedCreators.size > 0
                ? "bg-blue-50 border-blue-300 text-blue-700"
                : "hover:bg-gray-50 text-gray-500"
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Saved creators ({savedCreators.size})</span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 lg:gap-4">
          <button
            className={cn(
              "px-3 lg:px-4 py-2 rounded-lg transition-colors text-sm lg:text-base",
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
              "px-3 lg:px-4 py-2 rounded-lg transition-colors text-sm lg:text-base",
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
              "px-3 lg:px-4 py-2 rounded-lg transition-colors text-sm lg:text-base",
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
        <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-3 lg:space-y-0 lg:space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Sort by</span>
            <div className="relative" ref={sortDropdownRef}>
              <button
                type="button"
                className="flex items-center space-x-1 px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50"
                onClick={() => setSortDropdownOpen((v) => !v)}
              >
                <span className="text-sm text-gray-500">
                  {sortOptions.find((opt) => opt.value === sortBy)?.label ||
                    "Relevancy"}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
              {sortDropdownOpen && (
                <div className="absolute left-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                  {sortOptions.map((opt) => (
                    <button
                      key={opt.value}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                        sortBy === opt.value
                          ? "bg-blue-50 text-blue-700"
                          : "text-gray-700"
                      }`}
                      onClick={() => {
                        setSortBy(opt.value);
                        setSortDropdownOpen(false);
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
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
              aria-label="List view"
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
              aria-label="Grid view"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Creators Grid/List */}
      <div
        className={cn(
          "grid gap-4",
          viewMode === "list"
            ? "grid-cols-1"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        )}
      >
        {filteredCreators.length === 0 ? (
          <div className="col-span-full text-center text-gray-500 py-12">
            No creators found.
          </div>
        ) : (
          filteredCreators.map((creator, index) => (
            <motion.div
              key={creator.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
              }}
              className="bg-white rounded-lg border border-gray-200 transition-shadow"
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
                        <span className="font-medium text-gray-900">
                          {creator.username}
                        </span>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {creator.level}
                        </span>
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {creator.category}
                      </div>
                      <div className="text-sm text-gray-500">
                        {creator.demographics}
                      </div>
                    </div>
                  </div>
                  <button
                    className={cn(
                      "text-gray-400 hover:text-red-500 transition-colors",
                      savedCreators.has(creator.id) && "text-red-500"
                    )}
                    onClick={() => toggleSaved(creator.id)}
                  >
                    <Heart
                      className={cn(
                        "w-5 h-5",
                        savedCreators.has(creator.id) && "fill-current"
                      )}
                    />
                  </button>
                </div>

                {/* Badge */}
                <div className="mt-3">
                  <span
                    className={cn(
                      "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
                      getBadgeColor(creator.badge)
                    )}
                  >
                    {creator.badge === "Fast growing" && (
                      <TrendingUp className="w-3 h-3 mr-1" />
                    )}
                    {creator.badge === "Top performer" && (
                      <Award className="w-3 h-3 mr-1" />
                    )}
                    {creator.badge === "Trending" && (
                      <Zap className="w-3 h-3 mr-1" />
                    )}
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
                    <div className="font-medium text-gray-900">
                      {creator.gmv}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500">Items sold</div>
                    <div className="font-medium text-gray-900">
                      {creator.itemsSold}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500">Avg. video views</div>
                    <div className="font-medium text-gray-900">
                      {creator.avgVideoViews}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500">Engagement rate</div>
                    <div className="font-medium text-gray-900">
                      {creator.engagementRate}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex items-center space-x-2">
                  <button
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
                    onClick={() => handleInvite(creator)}
                  >
                    Invite
                  </button>
                  <button
                    className="p-2 text-gray-400 hover:text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    onClick={() => {
                      setSelectedCreator(creator);
                      setShowCreatorModal(true);
                    }}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Empty State */}
      {filteredCreators.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No creators found
          </h3>
          <p className="text-gray-500">
            Try adjusting your search criteria or filters.
          </p>
        </div>
      )}

      {/* Creator Details Modal */}
      <Modal
        isOpen={showCreatorModal}
        onClose={() => setShowCreatorModal(false)}
        title="Creator Profile"
        size="lg"
      >
        {selectedCreator && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-lg font-medium text-gray-600">
                  {selectedCreator.realName.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {selectedCreator.realName}
                </h3>
                <p className="text-gray-600">@{selectedCreator.username}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    {selectedCreator.level}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
                      getBadgeColor(selectedCreator.badge)
                    )}
                  >
                    {selectedCreator.badge}
                  </span>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {selectedCreator.gmv}
                </div>
                <div className="text-sm text-gray-600">Total GMV</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {selectedCreator.itemsSold}
                </div>
                <div className="text-sm text-gray-600">Items Sold</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {selectedCreator.avgVideoViews}
                </div>
                <div className="text-sm text-gray-600">Avg Views</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {selectedCreator.engagementRate}
                </div>
                <div className="text-sm text-gray-600">Engagement</div>
              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">
                  Category & Demographics
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">Category:</span>
                    <span className="text-sm text-gray-900">
                      {selectedCreator.category}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">Demographics:</span>
                    <span className="text-sm text-gray-900">
                      {selectedCreator.demographics}
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">
                  Performance Metrics
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      Content Quality
                    </span>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div
                          key={star}
                          className="w-3 h-3 bg-yellow-400 rounded-full"
                        ></div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Response Rate</span>
                    <span className="text-sm text-gray-900">95%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      Average Response Time
                    </span>
                    <span className="text-sm text-gray-900">2 hours</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  setShowCreatorModal(false);
                  handleInvite(selectedCreator);
                }}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Send Invitation
              </button>
              <button
                onClick={() => toggleSaved(selectedCreator.id)}
                className={cn(
                  "flex-1 py-2 px-4 rounded-lg border transition-colors font-medium",
                  savedCreators.has(selectedCreator.id)
                    ? "bg-red-50 border-red-200 text-red-700 hover:bg-red-100"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                )}
              >
                {savedCreators.has(selectedCreator.id)
                  ? "Remove from Saved"
                  : "Save Creator"}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Invite Modal */}
      <Modal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        title="Send Invitation"
        size="lg"
      >
        {creatorToInvite && (
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-gray-600">
                  {creatorToInvite.realName.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">
                  {creatorToInvite.realName}
                </h3>
                <p className="text-sm text-gray-600">
                  @{creatorToInvite.username}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Invitation Message
              </label>
              <textarea
                value={inviteMessage}
                onChange={(e) => setInviteMessage(e.target.value)}
                rows={5}
                className="w-full px-3 py-2 border rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Write your invitation message..."
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowInviteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={sendInvite}
                disabled={!inviteMessage.trim()}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Invitation</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
