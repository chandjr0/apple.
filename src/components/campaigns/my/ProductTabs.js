"use client";
import { useState } from "react";
import { CheckCircle, XCircle, Clock, AlertCircle } from "lucide-react";

export default function ProductTabs({ products, loading = false }) {
    const [activeTab, setActiveTab] = useState("all");

    // Handle the products object structure
    const productsArray = products ? Object.values(products).flat() : [];

    const tabs = [
        { id: "all", label: "All", count: productsArray.length },
        { id: "pending", label: "Pending", count: products?.pending?.length || 0 },
        { id: "approved", label: "Approved", count: products?.approved?.length || 0 },
        { id: "rejected", label: "Rejected", count: products?.rejected?.length || 0 },
    ];

    const getStatusIcon = (status) => {
        switch (status) {
            case "approved":
                return <CheckCircle className="h-4 w-4 text-green-600" />;
            case "rejected":
                return <XCircle className="h-4 w-4 text-red-600" />;
            case "pending":
                return <Clock className="h-4 w-4 text-amber-600" />;
            default:
                return <AlertCircle className="h-4 w-4 text-gray-600" />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "approved":
                return "bg-green-50 text-green-700 border-green-200";
            case "rejected":
                return "bg-red-50 text-red-700 border-red-200";
            case "pending":
                return "bg-amber-50 text-amber-700 border-amber-200";
            default:
                return "bg-gray-50 text-gray-600 border-gray-200";
        }
    };

    const getFilteredProducts = () => {
        if (activeTab === "all") {
            return productsArray;
        }

        // Map tab IDs to product categories
        const categoryMap = {
            pending: "pending",
            approved: "approved",
            rejected: "rejected"
        };

        const category = categoryMap[activeTab];
        return products?.[category] || [];
    };

    const filteredProducts = getFilteredProducts();

    if (loading) {
        return (
            <div className="space-y-4 bg-blue-50 rounded-lg p-4">
                <div className="flex gap-1 bg-blue-100 rounded-lg p-1 overflow-x-auto">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-8 w-20 bg-blue-200 rounded animate-pulse flex-shrink-0"></div>
                    ))}
                </div>
                <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-16 bg-blue-200 rounded animate-pulse"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4 bg-blue-50 rounded-lg p-4">
            {/* Tabs */}
            <div className="flex gap-1 bg-blue-100 rounded-lg p-1 overflow-x-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-3 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 ${activeTab === tab.id
                            ? "bg-white text-blue-900 shadow-sm"
                            : "text-blue-600 hover:text-blue-900"
                            }`}
                    >
                        {tab.label} ({tab.count})
                    </button>
                ))}
            </div>

            {/* Products List */}
            <div className="space-y-3">
                {filteredProducts.map((product) => (
                    <div
                        key={product.id}
                        className="flex items-center gap-3 p-3 sm:p-4 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                        <div className="flex-shrink-0">
                            {getStatusIcon(product.status || "pending")}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <div className="min-w-0 flex-1">
                                    <h4 className="text-sm sm:text-base font-medium text-gray-900 truncate">
                                        {product.title}
                                    </h4>
                                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                                        SKU: {product.skuId}
                                    </p>
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(product.status || "pending")}`}>
                                        {product.status || "pending"}
                                    </span>
                                    <div className="text-xs sm:text-sm text-gray-500">
                                        ${product.salePrice}
                                    </div>
                                </div>
                            </div>
                            <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm text-gray-600">
                                <div>Commission: {product.commission}%</div>
                                <div>Stock: {product.stock}</div>
                                <div>Samples: {product.samples}</div>
                                <div>Sold: {product.itemsSold}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                    <div className="text-3xl sm:text-4xl mb-2">📦</div>
                    <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">
                        No products found
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600">
                        {activeTab === "all"
                            ? "Add products to your campaign to get started."
                            : `No ${activeTab} products found.`
                        }
                    </p>
                </div>
            )}
        </div>
    );
} 