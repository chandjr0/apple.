"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Save,
  X,
  Calendar,
  Users,
  Target,
  DollarSign,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function CreateCampaignPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    registrationStart: "",
    registrationEnd: "",
    campaignStart: "",
    campaignEnd: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  const maxLengths = {
    name: 100,
    description: 500,
    notes: 1000,
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Campaign name is required";
    } else if (formData.name.length > maxLengths.name) {
      newErrors.name = `Campaign name must be ${maxLengths.name} characters or less`;
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.length > maxLengths.description) {
      newErrors.description = `Description must be ${maxLengths.description} characters or less`;
    }

    if (!formData.registrationStart) {
      newErrors.registrationStart = "Registration start date is required";
    }

    if (!formData.registrationEnd) {
      newErrors.registrationEnd = "Registration end date is required";
    }

    if (!formData.campaignStart) {
      newErrors.campaignStart = "Campaign start date is required";
    }

    if (!formData.campaignEnd) {
      newErrors.campaignEnd = "Campaign end date is required";
    }

    // Date validation
    if (formData.registrationStart && formData.registrationEnd) {
      if (
        new Date(formData.registrationStart) >=
        new Date(formData.registrationEnd)
      ) {
        newErrors.registrationEnd =
          "Registration end date must be after start date";
      }
    }

    if (formData.campaignStart && formData.campaignEnd) {
      if (new Date(formData.campaignStart) >= new Date(formData.campaignEnd)) {
        newErrors.campaignEnd = "Campaign end date must be after start date";
      }
    }

    if (formData.registrationEnd && formData.campaignStart) {
      if (
        new Date(formData.registrationEnd) > new Date(formData.campaignStart)
      ) {
        newErrors.campaignStart =
          "Campaign start date must be after registration end date";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setShowSaveModal(true);
  };

  const confirmSave = () => {
    // In a real app, this would save the campaign
    setShowSaveModal(false);
    router.push("/campaigns/my");
  };

  const handleCancel = () => {
    const hasChanges = Object.values(formData).some((value) => value !== "");
    if (hasChanges) {
      setShowCancelModal(true);
    } else {
      router.push("/campaigns/my");
    }
  };

  const confirmCancel = () => {
    setShowCancelModal(false);
    router.push("/campaigns/my");
  };

  const getCharacterCount = (field) => {
    return formData[field]?.length || 0;
  };

  const getCharacterCountColor = (field) => {
    const count = getCharacterCount(field);
    const max = maxLengths[field];
    const percentage = (count / max) * 100;

    if (percentage >= 90) return "text-red-500";
    if (percentage >= 75) return "text-yellow-500";
    return "text-gray-500";
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleCancel}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Create Campaign
            </h1>
            <p className="text-gray-600">
              Set up a new affiliate campaign for creators
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <form className="space-y-6">
            {/* Campaign Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Campaign Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={cn(
                  "w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                  errors.name ? "border-red-300" : "border-gray-300"
                )}
                placeholder="Enter campaign name"
              />
              <div className="flex items-center justify-between mt-1">
                {errors.name && (
                  <p className="text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.name}
                  </p>
                )}
                <span className={cn("text-sm", getCharacterCountColor("name"))}>
                  {getCharacterCount("name")}/{maxLengths.name}
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
                rows={4}
                className={cn(
                  "w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                  errors.description ? "border-red-300" : "border-gray-300"
                )}
                placeholder="Describe your campaign and what creators can expect"
              />
              <div className="flex items-center justify-between mt-1">
                {errors.description && (
                  <p className="text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.description}
                  </p>
                )}
                <span
                  className={cn(
                    "text-sm",
                    getCharacterCountColor("description")
                  )}
                >
                  {getCharacterCount("description")}/{maxLengths.description}
                </span>
              </div>
            </div>

            {/* Registration Period */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Registration Period
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={formData.registrationStart}
                    onChange={(e) =>
                      handleInputChange("registrationStart", e.target.value)
                    }
                    className={cn(
                      "w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                      errors.registrationStart
                        ? "border-red-300"
                        : "border-gray-300"
                    )}
                  />
                  {errors.registrationStart && (
                    <p className="text-sm text-red-600 mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.registrationStart}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date *
                  </label>
                  <input
                    type="date"
                    value={formData.registrationEnd}
                    onChange={(e) =>
                      handleInputChange("registrationEnd", e.target.value)
                    }
                    className={cn(
                      "w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                      errors.registrationEnd
                        ? "border-red-300"
                        : "border-gray-300"
                    )}
                  />
                  {errors.registrationEnd && (
                    <p className="text-sm text-red-600 mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.registrationEnd}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Campaign Period */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Campaign Period
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={formData.campaignStart}
                    onChange={(e) =>
                      handleInputChange("campaignStart", e.target.value)
                    }
                    className={cn(
                      "w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                      errors.campaignStart
                        ? "border-red-300"
                        : "border-gray-300"
                    )}
                  />
                  {errors.campaignStart && (
                    <p className="text-sm text-red-600 mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.campaignStart}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date *
                  </label>
                  <input
                    type="date"
                    value={formData.campaignEnd}
                    onChange={(e) =>
                      handleInputChange("campaignEnd", e.target.value)
                    }
                    className={cn(
                      "w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                      errors.campaignEnd ? "border-red-300" : "border-gray-300"
                    )}
                  />
                  {errors.campaignEnd && (
                    <p className="text-sm text-red-600 mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.campaignEnd}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Any additional notes or requirements for creators"
              />
              <div className="flex justify-end mt-1">
                <span
                  className={cn("text-sm", getCharacterCountColor("notes"))}
                >
                  {getCharacterCount("notes")}/{maxLengths.notes}
                </span>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex space-x-3">
        <button
          onClick={handleCancel}
          className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2"
        >
          <X className="w-4 h-4" />
          <span>Cancel</span>
        </button>
        <button
          onClick={handleSave}
          disabled={isSubmitting}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Campaign</span>
            </>
          )}
        </button>
      </div>

      {/* Save Success Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
              onClick={() => setShowSaveModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative bg-white rounded-lg shadow-xl p-6 max-w-md w-full"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Campaign Created Successfully!
                </h3>
                <p className="text-gray-600 mb-6">
                  Your campaign has been saved and is ready for creator
                  invitations.
                </p>
                <button
                  onClick={confirmSave}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  View Campaign
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
              onClick={() => setShowCancelModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative bg-white rounded-lg shadow-xl p-6 max-w-md w-full"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Discard Changes?
                </h3>
                <p className="text-gray-600 mb-6">
                  You have unsaved changes. Are you sure you want to leave
                  without saving?
                </p>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowCancelModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Continue Editing
                  </button>
                  <button
                    onClick={confirmCancel}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    Discard Changes
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
