"use client";
import { useState, useCallback, useRef, useEffect } from 'react';
import { Search, X, ChevronDown, Filter, Calendar } from 'lucide-react';
import { clsx } from '@/lib/format';

export default function CampaignFilters({
    filters,
    onFiltersChange,
    onClearFilters
}) {
    const [searchValue, setSearchValue] = useState(filters.q);
    const [openDropdown, setOpenDropdown] = useState(null);
    const dropdownRefs = useRef({});

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchValue !== filters.q) {
                onFiltersChange({ q: searchValue });
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [searchValue, filters.q, onFiltersChange]);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            let clickedInside = false;
            Object.values(dropdownRefs.current).forEach(ref => {
                if (ref && ref.contains(event.target)) {
                    clickedInside = true;
                }
            });

            if (!clickedInside) {
                setOpenDropdown(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleDropdown = useCallback((dropdown) => {
        setOpenDropdown(openDropdown === dropdown ? null : dropdown);
    }, [openDropdown]);

    const handleFilterChange = useCallback((filterType, value) => {
        const currentValues = filters[filterType] || [];
        let newValues;

        if (currentValues.includes(value)) {
            newValues = currentValues.filter(v => v !== value);
        } else {
            newValues = [...currentValues, value];
        }

        onFiltersChange({ [filterType]: newValues });
    }, [filters, onFiltersChange]);

    const hasActiveFilters = filters.q ||
        filters.campaignType !== 'All' ||
        filters.commissionMin ||
        filters.commissionMax ||
        filters.dateShortcut ||
        filters.exclusives.length > 0;

    const campaignTypes = ['All', 'Open to all', 'Targeted'];
    const dateShortcuts = [
        { value: 'active', label: 'Active now' },
        { value: 'ending7', label: 'Ending in 7 days' },
        { value: 'thismonth', label: 'This month' }
    ];
    const exclusives = ['Discount', 'Bundling', 'Product only on TikTok Shop', 'None'];

    return (
        <div className="sticky top-0 z-20 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-200 p-3 sm:p-4">
            <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 items-start sm:items-center">
                {/* Search Input */}
                <div className="relative flex-1 min-w-0 w-full sm:min-w-64">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search campaign by ID, seller or partner name"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                </div>

                {/* Campaign Type Segmented */}
                <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-full sm:w-auto">
                    {campaignTypes.map((type) => (
                        <button
                            key={type}
                            onClick={() => onFiltersChange({ campaignType: type })}
                            className={clsx(
                                "px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors flex-1 sm:flex-none",
                                filters.campaignType === type
                                    ? "bg-white text-gray-900 shadow-sm"
                                    : "text-gray-600 hover:text-gray-900"
                            )}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                {/* Commission Range */}
                <div className="flex items-center gap-1 sm:gap-2">
                    <Filter className="w-4 h-4 text-gray-400 hidden sm:block" />
                    <input
                        type="number"
                        placeholder="Min %"
                        value={filters.commissionMin || ''}
                        onChange={(e) => onFiltersChange({ commissionMin: e.target.value || null })}
                        className="w-14 sm:w-16 px-2 py-1.5 text-xs sm:text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        min="0"
                        max="100"
                    />
                    <span className="text-gray-400 text-xs sm:text-sm">-</span>
                    <input
                        type="number"
                        placeholder="Max %"
                        value={filters.commissionMax || ''}
                        onChange={(e) => onFiltersChange({ commissionMax: e.target.value || null })}
                        className="w-14 sm:w-16 px-2 py-1.5 text-xs sm:text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        min="0"
                        max="100"
                    />
                </div>

                {/* Date Shortcuts */}
                <div className="relative" ref={el => dropdownRefs.current.date = el}>
                    <button
                        onClick={() => toggleDropdown('date')}
                        className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 text-xs sm:text-sm border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                    >
                        <Calendar className="w-4 h-4" />
                        <span className="hidden sm:inline">Date</span>
                        <ChevronDown className={clsx("w-4 h-4 transition-transform", openDropdown === 'date' && "rotate-180")} />
                    </button>

                    {openDropdown === 'date' && (
                        <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                            {dateShortcuts.map((shortcut) => (
                                <button
                                    key={shortcut.value}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onFiltersChange({ dateShortcut: filters.dateShortcut === shortcut.value ? null : shortcut.value });
                                        setOpenDropdown(null);
                                    }}
                                    className={clsx(
                                        "w-full text-left px-3 py-2 text-sm hover:bg-gray-50",
                                        filters.dateShortcut === shortcut.value && "bg-blue-50 text-blue-700"
                                    )}
                                >
                                    {shortcut.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Exclusives Dropdown */}
                <div className="relative" ref={el => dropdownRefs.current.exclusives = el}>
                    <button
                        onClick={() => toggleDropdown('exclusives')}
                        className={clsx(
                            "flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 text-xs sm:text-sm border rounded-lg transition-colors",
                            filters.exclusives.length > 0
                                ? "bg-blue-50 border-blue-200 text-blue-700"
                                : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
                        )}
                    >
                        <span className="hidden sm:inline">Exclusives</span>
                        <span className="sm:hidden">Excl</span>
                        {filters.exclusives.length > 0 && (
                            <span className="bg-blue-100 text-blue-700 text-xs px-1 py-0.5 rounded-full">
                                {filters.exclusives.length}
                            </span>
                        )}
                        <ChevronDown className={clsx("w-4 h-4 transition-transform", openDropdown === 'exclusives' && "rotate-180")} />
                    </button>

                    {openDropdown === 'exclusives' && (
                        <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                            {exclusives.map((exclusive) => {
                                const isSelected = filters.exclusives.includes(exclusive);
                                return (
                                    <label
                                        key={exclusive}
                                        className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 cursor-pointer"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={isSelected}
                                            onChange={(e) => {
                                                e.stopPropagation();
                                                handleFilterChange('exclusives', exclusive);
                                            }}
                                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <span className={clsx(isSelected && "font-medium")}>
                                            {exclusive}
                                        </span>
                                    </label>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Clear All Button */}
                {hasActiveFilters && (
                    <button
                        onClick={onClearFilters}
                        className="flex items-center gap-1 px-2 sm:px-3 py-2 text-xs sm:text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                        <X className="w-4 h-4" />
                        <span className="hidden sm:inline">Clear all</span>
                        <span className="sm:hidden">Clear</span>
                    </button>
                )}
            </div>
        </div>
    );
} 