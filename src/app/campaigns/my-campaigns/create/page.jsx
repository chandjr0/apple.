"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CampaignForm from "@/components/campaigns/CampaignForm";
import { useToast } from "@/components/common/Toast";

export default function CreateMyCampaignPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Generate a new campaign ID
      const newCampaign = {
        ...values,
        id: `camp_${Date.now()}`,
        pendingProducts: 0,
        approvedProducts: 0,
        productsCount: 0,
      };

      console.log("New campaign created:", newCampaign);

      showToast({
        title: "Campaign created successfully",
        description: `${newCampaign.name} has been created and is ready for setup.`,
        variant: "success",
      });

      // Navigate back to campaigns list
      router.push("/campaigns/my-campaigns");
    } catch (error) {
      console.error("Error creating campaign:", error);
      showToast({
        title: "Failed to create campaign",
        description:
          "Please try again or contact support if the issue persists.",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push("/campaigns/my-campaigns");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-sm font-medium">Back to Campaigns</span>
          </button>
          <div className="h-6 w-px bg-gray-300" />
          <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
            Create New Campaign
          </h1>
        </div>
      </div>

      {/* Form */}
      <div className="py-6">
        <CampaignForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={loading}
          title="Create New Campaign"
        />
      </div>
    </div>
  );
}
