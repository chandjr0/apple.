export default function SectionCard({ title, children, actions, className = "" }) {
    return (
        <div className={`bg-white border border-gray-200 rounded-xl ${className}`}>
            {(title || actions) && (
                <div className="px-4 sm:px-6 py-4 sm:py-6 border-b border-gray-200">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                        {title && (
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{title}</h3>
                        )}
                        {actions && (
                            <div className="flex flex-wrap gap-2 sm:gap-3">
                                {actions}
                            </div>
                        )}
                    </div>
                </div>
            )}
            <div className="px-4 sm:px-6 py-4 sm:py-6">
                {children}
            </div>
        </div>
    );
} 