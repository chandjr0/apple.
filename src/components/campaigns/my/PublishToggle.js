"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PublishToggle({ checked, onChange, loading = false }) {
    const [showConfirm, setShowConfirm] = useState(false);

    const handleToggle = () => {
        if (checked) {
            // If currently published, show confirmation
            setShowConfirm(true);
        } else {
            // If currently unpublished, publish directly
            onChange(true);
        }
    };

    const handleConfirm = (confirmed) => {
        setShowConfirm(false);
        if (confirmed) {
            onChange(false);
        }
    };

    if (loading) {
        return (
            <div className="h-8 w-16 bg-gray-200 rounded-full animate-pulse"></div>
        );
    }

    return (
        <div className="relative">
            <button
                onClick={handleToggle}
                className={`relative inline-flex h-8 w-14 sm:h-10 sm:w-16 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${checked ? "bg-blue-600" : "bg-gray-200"
                    }`}
                disabled={loading}
            >
                <span
                    className={`inline-block h-6 w-6 sm:h-8 sm:w-8 transform rounded-full bg-white transition-transform ${checked ? "translate-x-7 sm:translate-x-8" : "translate-x-1"
                        }`}
                />
                <span className="absolute inset-0 flex items-center justify-center">
                    {checked ? (
                        <Eye className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600" />
                    ) : (
                        <EyeOff className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400" />
                    )}
                </span>
            </button>

            {/* Confirmation Modal */}
            {showConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg p-4 sm:p-6 max-w-sm w-full">
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Unpublish Campaign?</h3>
                        <p className="text-sm text-gray-600 mb-4">
                            This will hide the campaign from creators. You can republish it anytime.
                        </p>
                        <div className="flex gap-2 sm:gap-3">
                            <button
                                onClick={() => handleConfirm(false)}
                                className="flex-1 px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleConfirm(true)}
                                className="flex-1 px-3 sm:px-4 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            >
                                Unpublish
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
} 