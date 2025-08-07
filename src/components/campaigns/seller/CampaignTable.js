"use client";
import { useState, useRef, useEffect } from 'react';
import {
    ChevronUp,
    ChevronDown,
    Star,
    Download,
    Eye,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import { formatDateShort, formatPercent, clsx } from '@/lib/format';

export default function CampaignTable({
    campaigns,
    loading,
    table,
    onTableChange,
    onExportCSV
}) {
    // Calculate campaign status based on registration period
    const calculateCampaignStatus = (campaign) => {
        const now = new Date();
        const registrationStart = new Date(campaign.registrationStart);
        const registrationEnd = new Date(campaign.registrationEnd);

        if (registrationStart > now) {
            return "Upcoming";
        } else if (registrationEnd < now) {
            return "Closed";
        } else {
            return "Open";
        }
    };
    const [sortKey, setSortKey] = useState(table.sort.key);
    const [sortDir, setSortDir] = useState(table.sort.dir);

    const handleSort = (key) => {
        const newDir = sortKey === key && sortDir === 'asc' ? 'desc' : 'asc';
        setSortKey(key);
        setSortDir(newDir);
        onTableChange({ sort: { key, dir: newDir } });
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Open':
                return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            case 'Closed':
                return 'bg-rose-50 text-rose-700 border-rose-200';
            case 'Upcoming':
                return 'bg-amber-50 text-amber-700 border-amber-200';
            default:
                return 'bg-gray-50 text-gray-700 border-gray-200';
        }
    };

    const getCampaignTypeStyles = (type) => {
        switch (type) {
            case 'Open to all':
                return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            case 'Targeted':
                return 'bg-indigo-50 text-indigo-700 border-indigo-200';
            default:
                return 'bg-gray-50 text-gray-700 border-gray-200';
        }
    };

    const isEndingSoon = (campaign) => {
        const endDate = new Date(campaign.registrationEnd);
        const sevenDaysFromNow = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        return endDate <= sevenDaysFromNow && campaign.status === 'Open';
    };

    if (loading) {
        return (
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <div className="p-6">
                    <div className="animate-pulse space-y-4">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="flex space-x-4">
                                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/6"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/6"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/6"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/6"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (campaigns.length === 0) {
        return (
            <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Eye className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No campaigns found</h3>
                <p className="text-gray-500">Try adjusting your filters to find what you're looking for.</p>
            </div>
        );
    }

    const totalPages = Math.ceil(campaigns.length / table.pageSize);
    const startIndex = (table.page - 1) * table.pageSize;
    const endIndex = startIndex + table.pageSize;
    const paginatedCampaigns = campaigns.slice(startIndex, endIndex);

    return (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Seller
                            </th>
                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Type
                            </th>
                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Campaign
                            </th>
                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                                Registration Period
                            </th>
                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                                <button
                                    onClick={() => handleSort('campaignEnd')}
                                    className="flex items-center gap-1 hover:text-gray-700 transition-colors"
                                >
                                    Campaign Period
                                    {sortKey === 'campaignEnd' && (
                                        sortDir === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                                    )}
                                </button>
                            </th>
                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                <button
                                    onClick={() => handleSort('commissionMax')}
                                    className="flex items-center gap-1 hover:text-gray-700 transition-colors"
                                >
                                    Commission
                                    {sortKey === 'commissionMax' && (
                                        sortDir === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                                    )}
                                </button>
                            </th>
                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                                Exclusives
                            </th>
                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                            </th>
                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {paginatedCampaigns.map((campaign) => (
                            <tr key={campaign.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-3 sm:px-6 py-4">
                                    <div className="flex items-center">
                                        <img
                                            src={campaign.seller.avatarUrl}
                                            alt={campaign.seller.name}
                                            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full mr-2 sm:mr-3"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <div className="text-xs sm:text-sm font-medium text-gray-900 truncate">{campaign.seller.name}</div>
                                            <div className="text-xs text-gray-500 hidden sm:block">{campaign.seller.code}</div>
                                            <div className="flex items-center gap-1 mt-1">
                                                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                                                <span className="text-xs text-gray-500">{campaign.seller.rating}</span>
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-3 sm:px-6 py-4">
                                    <span className={clsx(
                                        "inline-flex items-center px-2 py-0.5 sm:px-2.5 rounded-full text-xs font-medium border",
                                        getCampaignTypeStyles(campaign.campaignType)
                                    )}>
                                        <span className="hidden sm:inline">{campaign.campaignType}</span>
                                        <span className="sm:hidden">{campaign.campaignType === 'Open to all' ? 'Open' : 'Target'}</span>
                                    </span>
                                </td>
                                <td className="px-3 sm:px-6 py-4">
                                    <div className="max-w-xs">
                                        <div className="text-xs sm:text-sm font-medium text-gray-900 truncate">
                                            {campaign.campaignName}
                                        </div>
                                        <div className="text-xs text-gray-500 hidden sm:block">ID: {campaign.id}</div>
                                    </div>
                                </td>
                                <td className="px-3 sm:px-6 py-4 text-sm text-gray-900 hidden lg:table-cell">
                                    <div>{formatDateShort(campaign.registrationStart)}</div>
                                    <div className="text-gray-500">to {formatDateShort(campaign.registrationEnd)}</div>
                                    {isEndingSoon(campaign) && (
                                        <div className="text-xs text-amber-600 font-medium mt-1">Ending soon</div>
                                    )}
                                </td>
                                <td className="px-3 sm:px-6 py-4 text-sm text-gray-900 hidden md:table-cell">
                                    <div>{formatDateShort(campaign.campaignStart)}</div>
                                    <div className="text-gray-500">to {formatDateShort(campaign.campaignEnd)}</div>
                                </td>
                                <td className="px-3 sm:px-6 py-4">
                                    <div className="text-xs sm:text-sm font-medium text-gray-900">
                                        {formatPercent(campaign.commissionMin)}–{formatPercent(campaign.commissionMax)}
                                    </div>
                                    <div className="text-xs text-gray-500 hidden sm:block">{campaign.commissionNote}</div>
                                </td>
                                <td className="px-3 sm:px-6 py-4 hidden lg:table-cell">
                                    <div className="text-xs sm:text-sm text-gray-900">
                                        {campaign.exclusives.length > 0
                                            ? campaign.exclusives.join(', ')
                                            : 'None'
                                        }
                                    </div>
                                </td>
                                <td className="px-3 sm:px-6 py-4">
                                    <span className={clsx(
                                        "inline-flex items-center px-2 py-0.5 sm:px-2.5 rounded-full text-xs font-medium border",
                                        getStatusStyles(calculateCampaignStatus(campaign))
                                    )}>
                                        {calculateCampaignStatus(campaign)}
                                    </span>
                                </td>
                                <td className="px-3 sm:px-6 py-4 text-sm text-gray-500">
                                    <a
                                        href={`/campaigns/seller-campaigns/${campaign.id}`}
                                        className="text-blue-600 hover:text-blue-800 font-medium text-xs sm:text-sm"
                                    >
                                        <span className="hidden sm:inline">View details</span>
                                        <span className="sm:hidden">View</span>
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="bg-white px-3 sm:px-6 py-3 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs sm:text-sm text-gray-700">
                    Showing {startIndex + 1} to {Math.min(endIndex, campaigns.length)} of {campaigns.length} results
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onTableChange({ page: table.page - 1 })}
                        disabled={table.page === 1}
                        className="px-2 sm:px-3 py-1 text-xs sm:text-sm border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs sm:text-sm text-gray-700">
                        Page {table.page} of {totalPages}
                    </span>
                    <button
                        onClick={() => onTableChange({ page: table.page + 1 })}
                        disabled={table.page >= totalPages}
                        className="px-2 sm:px-3 py-1 text-xs sm:text-sm border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Export Button */}
            <div className="bg-gray-50 px-3 sm:px-6 py-3 border-t border-gray-200">
                <button
                    onClick={onExportCSV}
                    className="flex items-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Export CSV</span>
                    <span className="sm:hidden">Export</span>
                </button>
            </div>
        </div>
    );
} 