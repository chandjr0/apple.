"use client";
import { useState } from "react";
import { Users, Target, Globe, Star } from "lucide-react";

export default function CreatorPrefs({ prefs, loading = false }) {
    const [activeTab, setActiveTab] = useState("audience");

    const tabs = [
        { id: "audience", label: "Audience", icon: Users },
        { id: "targeting", label: "Targeting", icon: Target },
        { id: "regions", label: "Regions", icon: Globe },
        { id: "tiers", label: "Tiers", icon: Star },
    ];

    if (loading) {
        return (
            <div className="space-y-4">
                <div className="flex gap-1 bg-gray-100 rounded-lg p-1 overflow-x-auto">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-8 w-20 bg-gray-200 rounded animate-pulse flex-shrink-0"></div>
                    ))}
                </div>
                <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-12 bg-gray-200 rounded animate-pulse"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Tabs */}
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1 overflow-x-auto">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-3 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-1 flex-shrink-0 ${activeTab === tab.id
                                    ? "bg-white text-gray-900 shadow-sm"
                                    : "text-gray-600 hover:text-gray-900"
                                }`}
                        >
                            <Icon className="h-3 w-3 sm:h-4 sm:w-4" />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Content */}
            <div className="space-y-4">
                {activeTab === "audience" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4">
                            <div className="text-lg sm:text-xl font-semibold text-blue-700">
                                {prefs?.audience?.minFollowers || "10K+"}
                            </div>
                            <div className="text-xs sm:text-sm text-blue-600">Min Followers</div>
                        </div>
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4">
                            <div className="text-lg sm:text-xl font-semibold text-green-700">
                                {prefs?.audience?.engagementRate || "3%+"}
                            </div>
                            <div className="text-xs sm:text-sm text-green-600">Min Engagement</div>
                        </div>
                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 sm:p-4">
                            <div className="text-lg sm:text-xl font-semibold text-purple-700">
                                {prefs?.audience?.contentQuality || "High"}
                            </div>
                            <div className="text-xs sm:text-sm text-purple-600">Content Quality</div>
                        </div>
                    </div>
                )}

                {activeTab === "targeting" && (
                    <div className="space-y-3">
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4">
                            <h4 className="text-sm sm:text-base font-medium text-gray-900 mb-2">Content Types</h4>
                            <div className="flex flex-wrap gap-2">
                                {(prefs?.targeting?.contentTypes || ["Video", "Photo", "Story", "Reel"]).map((type) => (
                                    <span key={type} className="px-2 py-1 bg-white border border-gray-300 rounded text-xs sm:text-sm">
                                        {type}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4">
                            <h4 className="text-sm sm:text-base font-medium text-gray-900 mb-2">Categories</h4>
                            <div className="flex flex-wrap gap-2">
                                {(prefs?.targeting?.categories || ["Fashion", "Beauty", "Lifestyle"]).map((category) => (
                                    <span key={category} className="px-2 py-1 bg-white border border-gray-300 rounded text-xs sm:text-sm">
                                        {category}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "regions" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                        {(prefs?.regions || ["North America", "Europe", "Asia Pacific", "Latin America", "Middle East", "Africa"]).map((region) => (
                            <div key={region} className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm sm:text-base font-medium text-gray-900">{region}</span>
                                    <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
                                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === "tiers" && (
                    <div className="space-y-3">
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 sm:p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="text-sm sm:text-base font-medium text-yellow-900">Gold Tier</h4>
                                    <p className="text-xs sm:text-sm text-yellow-700">Premium creators with high engagement</p>
                                </div>
                                <div className="text-lg sm:text-xl font-semibold text-yellow-700">15%</div>
                            </div>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="text-sm sm:text-base font-medium text-gray-900">Silver Tier</h4>
                                    <p className="text-xs sm:text-sm text-gray-700">Established creators with good reach</p>
                                </div>
                                <div className="text-lg sm:text-xl font-semibold text-gray-700">12%</div>
                            </div>
                        </div>
                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 sm:p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="text-sm sm:text-base font-medium text-orange-900">Bronze Tier</h4>
                                    <p className="text-xs sm:text-sm text-orange-700">Emerging creators with potential</p>
                                </div>
                                <div className="text-lg sm:text-xl font-semibold text-orange-700">10%</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
} 