"use client";
import { useState, useEffect, useRef } from 'react';
import { X, Mail, MessageCircle, Phone } from 'lucide-react';

export default function JoinModal({
    open,
    campaignName,
    joined = false,
    onClose,
    onSubmit
}) {
    const [formData, setFormData] = useState({
        email: '',
        whatsapp: '',
        phone: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const modalRef = useRef(null);
    const emailInputRef = useRef(null);

    // Focus email input when modal opens
    useEffect(() => {
        if (open && emailInputRef.current) {
            setTimeout(() => emailInputRef.current.focus(), 100);
        }
    }, [open]);

    // Reset form when modal opens
    useEffect(() => {
        if (open) {
            setFormData({ email: '', whatsapp: '', phone: '' });
            setErrors({});
        }
    }, [open]);

    const validateForm = () => {
        const newErrors = {};

        // Email validation
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        // WhatsApp validation (if provided)
        if (formData.whatsapp.trim() && !/^\+[1-9]\d{1,14}$/.test(formData.whatsapp)) {
            newErrors.whatsapp = 'Please enter a valid WhatsApp number with country code (e.g., +1234567890)';
        }

        // Phone validation (if provided)
        if (formData.phone.trim()) {
            if (!/^\+[1-9]\d{1,14}$/.test(formData.phone)) {
                newErrors.phone = 'Please enter a valid phone number with country code (e.g., +1234567890)';
            }
            // Check if phone is different from WhatsApp
            if (formData.phone === formData.whatsapp) {
                newErrors.phone = 'Phone number must be different from WhatsApp number';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);
        try {
            await onSubmit(formData);
            onClose();
        } catch (error) {
            console.error('Submit error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
                {/* Backdrop */}
                <div
                    className="fixed inset-0 bg-black bg-opacity-25 transition-opacity"
                    onClick={onClose}
                />

                {/* Modal */}
                <div
                    ref={modalRef}
                    className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-auto m-4"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
                        <div className="flex-1 min-w-0">
                            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Join Campaign</h3>
                            <p className="text-xs sm:text-sm text-gray-500 mt-1 truncate">{campaignName}</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0 ml-3"
                            aria-label="Close modal"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Content */}
                    <form onSubmit={handleSubmit} className="p-4 sm:p-6">
                        {joined ? (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Mail className="w-8 h-8 text-emerald-600" />
                                </div>
                                <h4 className="text-lg font-medium text-gray-900 mb-2">Already Joined</h4>
                                <p className="text-gray-500">You have already joined this campaign.</p>
                            </div>
                        ) : (
                            <>
                                <div className="space-y-4">
                                    {/* Email */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Email Address *
                                        </label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <input
                                                ref={emailInputRef}
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => handleInputChange('email', e.target.value)}
                                                className={`w-full pl-10 pr-4 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.email ? 'border-red-300' : 'border-gray-300'
                                                    }`}
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                        {errors.email && (
                                            <p className="text-red-600 text-xs mt-1">{errors.email}</p>
                                        )}
                                    </div>

                                    {/* WhatsApp */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            WhatsApp Number (Optional)
                                        </label>
                                        <div className="relative">
                                            <MessageCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <input
                                                type="tel"
                                                value={formData.whatsapp}
                                                onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                                                className={`w-full pl-10 pr-4 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.whatsapp ? 'border-red-300' : 'border-gray-300'
                                                    }`}
                                                placeholder="+1234567890"
                                            />
                                        </div>
                                        {errors.whatsapp && (
                                            <p className="text-red-600 text-xs mt-1">{errors.whatsapp}</p>
                                        )}
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Phone Number (Optional)
                                        </label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <input
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => handleInputChange('phone', e.target.value)}
                                                className={`w-full pl-10 pr-4 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.phone ? 'border-red-300' : 'border-gray-300'
                                                    }`}
                                                placeholder="+1234567890"
                                            />
                                        </div>
                                        {errors.phone && (
                                            <p className="text-red-600 text-xs mt-1">{errors.phone}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-6 text-sm text-gray-500">
                                    <p>By joining this campaign, you agree to receive communications from the seller about this collaboration.</p>
                                </div>
                            </>
                        )}
                    </form>

                    {/* Footer */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-gray-200">
                        <button
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        {!joined && (
                            <button
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Joining...' : 'Join Campaign'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
} 