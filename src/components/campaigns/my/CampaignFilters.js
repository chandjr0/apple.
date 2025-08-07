"use client";
import { useState, useEffect, useRef } from "react";
import { Search, Filter, X, ChevronDown } from "lucide-react";

export default function CampaignFilters({ filters, onFiltersChange, loading = false }) {
    const [searchValue, setSearchValue] = useState(filters.q || "");
    const [isMarketOpen, setIsMarketOpen] = useState(false);
    const [isPeriodOpen, setIsPeriodOpen] = useState(false);
    const [isPublishOpen, setIsPublishOpen] = useState(false);
    const searchTimeoutRef = useRef(null);
    const marketRef = useRef(null);
    const periodRef = useRef(null);
    const publishRef = useRef(null);

    const markets = ["All", "MY", "SG", "ID"];
    const periods = ["All", "Active now", "Ending in 7 days"];
    const publishOptions = ["All", "Published", "Unpublished"];

    useEffect(() => {
        if (searchTimeoutRef.current) {
            clearTimeout(searchTimeoutRef.current);
        }
        searchTimeoutRef.current = setTimeout(() => {
            onFiltersChange({ ...filters, q: searchValue, page: 1 });
        }, 300);
        return () => {
            if (searchTimeoutRef.current) {
                clearTimeout(searchTimeoutRef.current);
            }
        };
    }, [searchValue]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (marketRef.current && !marketRef.current.contains(event.target)) {
                setIsMarketOpen(false);
            }
            if (periodRef.current && !periodRef.current.contains(event.target)) {
                setIsPeriodOpen(false);
            }
            if (publishRef.current && !publishRef.current.contains(event.target)) {
                setIsPublishOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleStatusChange = (status) => {
        onFiltersChange({ ...filters, status, page: 1 });
    };

    const handleMarketChange = (market, e) => {
        e?.stopPropagation();
        onFiltersChange({ ...filters, market: market === "All" ? "" : market, page: 1 });
        setIsMarketOpen(false);
    };

    const handlePeriodChange = (period, e) => {
        e?.stopPropagation();
        onFiltersChange({ ...filters, reg: period === "All" ? "" : period, page: 1 });
        setIsPeriodOpen(false);
    };

    const handlePublishChange = (publish, e) => {
        e?.stopPropagation();
        onFiltersChange({ ...filters, publish: publish === "All" ? "" : publish, page: 1 });
        setIsPublishOpen(false);
    };

    const clearAllFilters = () => {
        setSearchValue("");
        onFiltersChange({
            q: "",
            status: "",
            market: "",
            reg: "",
            publish: "",
            page: 1
        });
    };

    const hasActiveFilters = filters.q || filters.status || filters.market || filters.reg || filters.publish;

    if (loading) {
        return (
            <div className="bg-white border border-gray-200 rounded-xl p-3 sm:p-4 mb-6">
                <div className="flex flex-wrap gap-2 sm:gap-4">
                    <div className="h-10 bg-gray-200 rounded-lg animate-pulse w-full sm:w-64"></div>
                    <div className="h-10 bg-gray-200 rounded-lg animate-pulse w-24 sm:w-32"></div>
                    <div className="h-10 bg-gray-200 rounded-lg animate-pulse w-24 sm:w-32"></div>
                    <div className="h-10 bg-gray-200 rounded-lg animate-pulse w-24 sm:w-32"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white border border-gray-200 rounded-xl p-3 sm:p-4 mb-6 sticky top-0 z-10">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center">
                {/* Search */}
                <div className="relative flex-1 min-w-0 w-full sm:w-auto">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                        type="text"
                        placeholder="Search campaign ID or campaign name"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                </div>

                {/* Status Tabs */}
                <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-full sm:w-auto overflow-x-auto">
                    {["All", "Ready", "Upcoming", "Ongoing", "Closed"].map((status) => (
                        <button
                            key={status}
                            onClick={() => handleStatusChange(status === "All" ? "" : status)}
                            className={`px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${filters.status === (status === "All" ? "" : status)
                                ? "bg-white text-gray-900 shadow-sm"
                                : "text-gray-600 hover:text-gray-900"
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                {/* Market Select */}
                <div className="relative" ref={marketRef}>
                    <button
                        onClick={() => setIsMarketOpen(!isMarketOpen)}
                        className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm whitespace-nowrap"
                    >
                        <span className="text-sm">
                            {filters.market || "All Markets"}
                        </span>
                        <ChevronDown className="h-4 w-4" />
                    </button>
                    {isMarketOpen && (
                        <div className="absolute top-full left-0 mt-1 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                            {markets.map((market) => (
                                <button
                                    key={market}
                                    onClick={(e) => handleMarketChange(market, e)}
                                    className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                                >
                                    {market}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Period Select */}
                <div className="relative" ref={periodRef}>
                    <button
                        onClick={() => setIsPeriodOpen(!isPeriodOpen)}
                        className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm whitespace-nowrap"
                    >
                        <span className="text-sm">
                            {filters.reg || "All Periods"}
                        </span>
                        <ChevronDown className="h-4 w-4" />
                    </button>
                    {isPeriodOpen && (
                        <div className="absolute top-full left-0 mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                            {periods.map((period) => (
                                <button
                                    key={period}
                                    onClick={(e) => handlePeriodChange(period, e)}
                                    className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                                >
                                    {period}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Publish Filter */}
                <div className="relative" ref={publishRef}>
                    <button
                        onClick={() => setIsPublishOpen(!isPublishOpen)}
                        className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm whitespace-nowrap"
                    >
                        <span className="text-sm">
                            {filters.publish || "All"}
                        </span>
                        <ChevronDown className="h-4 w-4" />
                    </button>
                    {isPublishOpen && (
                        <div className="absolute top-full left-0 mt-1 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                            {publishOptions.map((option) => (
                                <button
                                    key={option}
                                    onClick={(e) => handlePublishChange(option, e)}
                                    className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Clear All */}
                {hasActiveFilters && (
                    <button
                        onClick={clearAllFilters}
                        className="flex items-center gap-1 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg whitespace-nowrap"
                    >
                        <X className="h-4 w-4" />
                        Clear all
                    </button>
                )}
            </div>
        </div>
    );
} 