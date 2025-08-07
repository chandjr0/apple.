"use client";
import { useState, useEffect, use } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CampaignForm from "@/components/campaigns/CampaignForm";
import { useToast } from "@/components/common/Toast";
import { mockCampaignDetail } from "@/lib/mock/myCampaigns";

export default function EditSellerCampaignPage({ params }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [campaign, setCampaign] = useState(null);

  // Unwrap params using React.use()
  const unwrappedParams = use(params);
  const campaignId = unwrappedParams.id;

  useEffect(() => {
    const loadCampaign = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 600));
        const campaignData = mockCampaignDetail(campaignId);
        if (campaignData) {
          setCampaign(campaignData.basics);
        } else {
          showToast({
            title: "Seller campaign not found",
            description:
              "The seller campaign you're looking for doesn't exist.",
            variant: "error",
          });
          router.push("/campaigns/seller-campaigns");
        }
      } catch (error) {
        console.error("Error loading seller campaign:", error);
        showToast({
          title: "Failed to load seller campaign",
          description:
            "Please try again or contact support if the issue persists.",
          variant: "error",
        });
        router.push("/campaigns/seller-campaigns");
      } finally {
        setLoading(false);
      }
    };

    loadCampaign();
  }, [campaignId, router, showToast]);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("Updated seller campaign:", values);

      showToast({
        title: "Seller campaign updated successfully",
        description: `${values.name} has been updated successfully.`,
        variant: "success",
      });

      // Navigate back to campaign details
      router.push(`/campaigns/seller-campaigns/${campaignId}`);
    } catch (error) {
      console.error("Error updating seller campaign:", error);
      showToast({
        title: "Failed to update seller campaign",
        description:
          "Please try again or contact support if the issue persists.",
        variant: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.push(`/campaigns/seller-campaigns/${campaignId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading seller campaign...</p>
        </div>
      </div>
    );
  }

  if (!campaign) {
    return null;
  }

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
            <span className="text-sm font-medium">Back to Seller Campaign</span>
          </button>
          <div className="h-6 w-px bg-gray-300" />
          <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
            Edit Seller Campaign
          </h1>
        </div>
      </div>

      {/* Form */}
      <div className="py-6">
        <CampaignForm
          initialValues={campaign}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={submitting}
          title="Edit Seller Campaign"
        />
      </div>
    </div>
  );
}
