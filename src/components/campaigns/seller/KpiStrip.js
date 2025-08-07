export default function KpiStrip({ kpis, loading = false }) {
    const kpiItems = [
        { label: 'Total', value: kpis.total, color: 'bg-gray-100 text-gray-700' },
        { label: 'Open to all', value: kpis.openToAll, color: 'bg-emerald-100 text-emerald-700' },
        { label: 'Targeted', value: kpis.targeted, color: 'bg-indigo-100 text-indigo-700' },
        { label: 'Active', value: kpis.active, color: 'bg-blue-100 text-blue-700' },
        { label: 'Ending soon', value: kpis.endingSoon, color: 'bg-amber-100 text-amber-700' }
    ];

    return (
        <div className="flex flex-wrap gap-2 sm:gap-3">
            {kpiItems.map((item) => (
                <div
                    key={item.label}
                    className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium ${item.color} transition-colors`}
                >
                    {loading ? (
                        <div className="flex items-center gap-1 sm:gap-2">
                            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-current opacity-30 rounded animate-pulse"></div>
                            <span className="opacity-50 text-xs sm:text-sm">Loading...</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-1 sm:gap-2">
                            <span className="text-xs sm:text-sm">{item.label}</span>
                            <span className="font-bold text-xs sm:text-sm">{item.value}</span>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
} 