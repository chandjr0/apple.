"use client";
import { formatCurrency, formatNumber } from "@/lib/format";

export default function InlineStat({ label, value, type = "text" }) {
    const formatValue = (val, type) => {
        switch (type) {
            case "currency":
                return formatCurrency(val);
            case "number":
                return formatNumber(val);
            case "percent":
                return `${val}%`;
            default:
                return val;
        }
    };

    return (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4">
            <div className="text-xs sm:text-sm font-medium text-gray-600 mb-1">{label}</div>
            <div className="text-sm sm:text-base font-semibold text-gray-900">
                {formatValue(value, type)}
            </div>
        </div>
    );
} 