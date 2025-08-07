"use client";
import { useState } from "react";
import { MoreHorizontal, Eye, Edit, Trash2, ExternalLink, ChevronUp, ChevronDown } from "lucide-react";
import { formatDateShort } from "@/lib/format";

export default function CampaignTable({ campaigns, onEdit, onDelete, onView, loading = false, sortConfig, onSort }) {
    const [selectedRows, setSelectedRows] = useState(new Set());

    const handleSort = (key) => {
        if (onSort) {
            onSort(key);
        }
    };

    const handleSelectAll = (checked) => {
        if (checked) {
            setSelectedRows(new Set(campaigns.map(c => c.id)));
        } else {
            setSelectedRows(new Set());
        }
    };

    const handleSelectRow = (id, checked) => {
        const newSelected = new Set(selectedRows);
        if (checked) {
            newSelected.add(id);
        } else {
            newSelected.delete(id);
        }
        setSelectedRows(newSelected);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Ready":
                return "bg-blue-50 text-blue-700 border-blue-200";
            case "Upcoming":
                return "bg-amber-50 text-amber-700 border-amber-200";
            case "Ongoing":
                return "bg-green-50 text-green-700 border-green-200";
            case "Closed":
                return "bg-gray-50 text-gray-600 border-gray-200";
            default:
                return "bg-gray-50 text-gray-600 border-gray-200";
        }
    };

    const getSortIcon = (key) => {
        if (!sortConfig || sortConfig.key !== key) {
            return <ChevronDown className="h-4 w-4 text-gray-400" />;
        }
        return sortConfig.direction === "asc"
            ? <ChevronUp className="h-4 w-4 text-gray-600" />
            : <ChevronDown className="h-4 w-4 text-gray-600" />;
    };

    if (loading) {
        return (
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-3 sm:px-4 py-3 text-left">
                                    <div className="h-4 w-4 bg-gray-200 rounded animate-pulse"></div>
                                </th>
                                <th className="px-3 sm:px-4 py-3 text-left">
                                    <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
                                </th>
                                <th className="px-3 sm:px-4 py-3 text-left">
                                    <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                                </th>
                                <th className="px-3 sm:px-4 py-3 text-left">
                                    <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
                                </th>
                                <th className="px-3 sm:px-4 py-3 text-left">
                                    <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
                                </th>
                                <th className="px-3 sm:px-4 py-3 text-left">
                                    <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                                </th>
                                <th className="px-3 sm:px-4 py-3 text-left">
                                    <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
                                </th>
                                <th className="px-3 sm:px-4 py-3 text-left">
                                    <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {[...Array(5)].map((_, i) => (
                                <tr key={i} className="border-t border-gray-200">
                                    <td className="px-3 sm:px-4 py-3">
                                        <div className="h-4 w-4 bg-gray-200 rounded animate-pulse"></div>
                                    </td>
                                    <td className="px-3 sm:px-4 py-3">
                                        <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
                                    </td>
                                    <td className="px-3 sm:px-4 py-3">
                                        <div className="h-6 w-16 bg-gray-200 rounded animate-pulse"></div>
                                    </td>
                                    <td className="px-3 sm:px-4 py-3">
                                        <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
                                    </td>
                                    <td className="px-3 sm:px-4 py-3">
                                        <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
                                    </td>
                                    <td className="px-3 sm:px-4 py-3">
                                        <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                                    </td>
                                    <td className="px-3 sm:px-4 py-3">
                                        <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
                                    </td>
                                    <td className="px-3 sm:px-4 py-3">
                                        <div className="h-4 w-8 bg-gray-200 rounded animate-pulse"></div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-3 sm:px-4 py-3 text-left">
                                <input
                                    type="checkbox"
                                    checked={selectedRows.size === campaigns.length && campaigns.length > 0}
                                    onChange={(e) => handleSelectAll(e.target.checked)}
                                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                />
                            </th>
                            <th className="px-3 sm:px-4 py-3 text-left">
                                <button
                                    onClick={() => handleSort("name")}
                                    className="flex items-center gap-1 text-xs sm:text-sm font-medium text-gray-700 hover:text-gray-900"
                                >
                                    Campaign Name
                                    {getSortIcon("name")}
                                </button>
                            </th>
                            <th className="px-3 sm:px-4 py-3 text-left">
                                <button
                                    onClick={() => handleSort("status")}
                                    className="flex items-center gap-1 text-xs sm:text-sm font-medium text-gray-700 hover:text-gray-900"
                                >
                                    Status
                                    {getSortIcon("status")}
                                </button>
                            </th>
                            <th className="px-3 sm:px-4 py-3 text-left">
                                <span className="text-xs sm:text-sm font-medium text-gray-700">Market</span>
                            </th>
                            <th className="px-3 sm:px-4 py-3 text-left">
                                <span className="text-xs sm:text-sm font-medium text-gray-700">Registration Period</span>
                            </th>
                            <th className="px-3 sm:px-4 py-3 text-left">
                                <span className="text-xs sm:text-sm font-medium text-gray-700">Products</span>
                            </th>
                            <th className="px-3 sm:px-4 py-3 text-left">
                                <button
                                    onClick={() => handleSort("createdAt")}
                                    className="flex items-center gap-1 text-xs sm:text-sm font-medium text-gray-700 hover:text-gray-900"
                                >
                                    Created
                                    {getSortIcon("createdAt")}
                                </button>
                            </th>
                            <th className="px-3 sm:px-4 py-3 text-left">
                                <span className="text-xs sm:text-sm font-medium text-gray-700">Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {campaigns.map((campaign) => (
                            <tr key={campaign.id} className="border-t border-gray-200 hover:bg-gray-50">
                                <td className="px-3 sm:px-4 py-3">
                                    <input
                                        type="checkbox"
                                        checked={selectedRows.has(campaign.id)}
                                        onChange={(e) => handleSelectRow(campaign.id, e.target.checked)}
                                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                </td>
                                <td className="px-3 sm:px-4 py-3">
                                    <div className="min-w-0">
                                        <div className="text-sm font-medium text-gray-900 truncate">
                                            {campaign.name}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            ID: {campaign.id}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-3 sm:px-4 py-3">
                                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(campaign.status)}`}>
                                        {campaign.status}
                                    </span>
                                </td>
                                <td className="px-3 sm:px-4 py-3">
                                    <span className="text-sm text-gray-900">{campaign.market}</span>
                                </td>
                                <td className="px-3 sm:px-4 py-3">
                                    <div className="text-xs sm:text-sm text-gray-900">
                                        <div>{formatDateShort(campaign.registrationStart)}</div>
                                        <div className="text-gray-500">to {formatDateShort(campaign.registrationEnd)}</div>
                                    </div>
                                </td>
                                <td className="px-3 sm:px-4 py-3">
                                    <span className="text-sm text-gray-900">{campaign.productsCount}</span>
                                </td>
                                <td className="px-3 sm:px-4 py-3">
                                    <span className="text-xs sm:text-sm text-gray-900">{formatDateShort(campaign.createdAt)}</span>
                                </td>
                                <td className="px-3 sm:px-4 py-3">
                                    <div className="flex items-center gap-1">
                                        <button
                                            onClick={() => onView?.(campaign)}
                                            className="p-1 text-gray-400 hover:text-gray-600 rounded"
                                            title="View"
                                        >
                                            <Eye className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => onEdit?.(campaign)}
                                            className="p-1 text-gray-400 hover:text-gray-600 rounded"
                                            title="Edit"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => onDelete?.(campaign)}
                                            className="p-1 text-gray-400 hover:text-red-600 rounded"
                                            title="Delete"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {campaigns.length === 0 && !loading && (
                <div className="text-center py-8 text-gray-500">
                    <div className="text-4xl mb-2">📋</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No campaigns found</h3>
                    <p className="text-gray-600">Create your first campaign to get started.</p>
                </div>
            )}
        </div>
    );
} 