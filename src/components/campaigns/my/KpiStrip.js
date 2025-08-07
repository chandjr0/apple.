"use client";
import { formatNumber } from "@/lib/format";

export default function KpiStrip({ kpis, loading = false }) {
    if (loading) {
        return (
            <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex-shrink-0">
                        <div className="h-12 sm:h-16 w-16 sm:w-24 bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>
                ))}
            </div>
        );
    }

    const kpiItems = [
        { label: "Total", value: kpis.total, color: "bg-gray-100 text-gray-700" },
        { label: "Ready", value: kpis.ready, color: "bg-blue-100 text-blue-700" },
        { label: "Upcoming", value: kpis.upcoming, color: "bg-amber-100 text-amber-700" },
        { label: "Ongoing", value: kpis.ongoing, color: "bg-green-100 text-green-700" },
        { label: "Closed", value: kpis.closed, color: "bg-gray-100 text-gray-600" }
    ];

    return (
        <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2">
            {kpiItems.map((item) => (
                <div key={item.label} className="flex-shrink-0">
                    <div className={`px-3 sm:px-4 py-2 sm:py-3 rounded-lg ${item.color} min-w-[80px] sm:min-w-[100px] text-center`}>
                        <div className="text-lg sm:text-2xl font-semibold">{formatNumber(item.value)}</div>
                        <div className="text-xs sm:text-sm font-medium">{item.label}</div>
                    </div>
                </div>
            ))}
        </div>
    );
} 