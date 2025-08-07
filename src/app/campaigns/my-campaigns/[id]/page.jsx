"use client";
import { useState, useEffect, use } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Edit } from "lucide-react";
import { mockCampaignDetail } from "@/lib/mock/myCampaigns";
import { useToast } from "@/components/common/Toast";
import PublishToggle from "@/components/campaigns/my/PublishToggle";
import InlineStat from "@/components/campaigns/my/InlineStat";
import SectionCard from "@/components/common/SectionCard";
import ProductTabs from "@/components/campaigns/my/ProductTabs";
import CreatorPrefs from "@/components/campaigns/my/CreatorPrefs";

export default function CampaignDetailsPage({ params }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  // Unwrap params using React.use()
  const unwrappedParams = use(params);
  const campaignId = unwrappedParams.id;

  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(
    searchParams.get("tab") || "campaign-info"
  );
  const [publishState, setPublishState] = useState(false);

  // Load campaign details
  useEffect(() => {
    const loadCampaign = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 400));
      const campaignData = mockCampaignDetail(campaignId);
      if (campaignData) {
        setCampaign(campaignData);
        setPublishState(true); // Mock published state
      }
      setLoading(false);
    };

    loadCampaign();
  }, [campaignId]);

  const handlePublishToggle = (published) => {
    setPublishState(published);
    showToast({
      title: published ? "Campaign published" : "Campaign unpublished",
      description: published
        ? "Your campaign is now visible to creators."
        : "Creators will no longer see this campaign.",
      variant: published ? "success" : "warning",
    });
  };

  const handleEdit = () => {
    router.push(`/campaigns/my-campaigns/${campaignId}/edit`);
  };

  if (loading) {
    return (
      <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
        <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 sm:mb-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="h-6 sm:h-8 w-6 sm:w-8 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-6 sm:h-8 w-24 sm:w-32 bg-gray-200 rounded animate-pulse"></div>
            </div>
            <div className="h-8 w-20 sm:w-24 bg-gray-200 rounded animate-pulse"></div>
          </div>
          <div className="space-y-3 sm:space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-12 sm:h-16 bg-gray-200 rounded animate-pulse"
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="p-3 sm:p-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-12 text-center">
          <div className="text-gray-500 mb-4">
            <div className="text-4xl sm:text-6xl mb-4">❌</div>
            <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">
              Campaign not found
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              The campaign you're looking for doesn't exist.
            </p>
          </div>
          <button
            onClick={() => router.push("/campaigns/my-campaigns")}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to campaigns
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "campaign-info", label: "Campaign Info" },
    { id: "sample-management", label: "Sample Management" },
    { id: "performance", label: "Performance" },
  ];

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      {/* Top Bar */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => router.push("/campaigns/my-campaigns")}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-4 sm:h-5 w-4 sm:w-5" />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="text-lg sm:text-2xl font-semibold text-gray-900 truncate">
                {campaign.basics.name}
              </h1>
              <p className="text-xs sm:text-sm text-gray-500">
                Campaign ID: {campaign.basics.id}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleEdit}
              className="inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              <Edit className="h-4 w-4" />
              <span className="hidden sm:inline">Edit</span>
            </button>
            <PublishToggle
              checked={publishState}
              onChange={handlePublishToggle}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border border-gray-200 rounded-xl">
        <div className="border-b border-gray-200">
          <div className="flex gap-1 p-3 sm:p-4 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-6">
          {/* Campaign Info Tab */}
          {activeTab === "campaign-info" && (
            <div className="space-y-4 sm:space-y-6">
              {/* Header Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <InlineStat
                  label="Registration Period"
                  value={`${new Date(
                    campaign.basics.registrationStart
                  ).toLocaleDateString()} - ${new Date(
                    campaign.basics.registrationEnd
                  ).toLocaleDateString()}`}
                  type="text"
                />
                <InlineStat
                  label="Seller Range"
                  value={campaign.basics.sellerRange}
                  type="text"
                />
                <InlineStat
                  label="Commission Requirement"
                  value={`≥${campaign.basics.commissionRequirement}%`}
                  type="text"
                />
                <InlineStat
                  label="Market"
                  value={campaign.basics.market}
                  type="text"
                />
              </div>

              {/* Products Section */}
              <SectionCard
                title="Products"
                actions={
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button className="px-3 py-1 text-xs sm:text-sm bg-green-600 text-white rounded hover:bg-green-700">
                      Approve Selected
                    </button>
                    <button className="px-3 py-1 text-xs sm:text-sm bg-red-600 text-white rounded hover:bg-red-700">
                      Reject Selected
                    </button>
                  </div>
                }
              >
                <ProductTabs products={campaign.products} loading={loading} />
              </SectionCard>

              {/* Creator Preferences */}
              <SectionCard title="Creator Preferences">
                <CreatorPrefs prefs={campaign.creatorPrefs} loading={loading} />
              </SectionCard>
            </div>
          )}

          {/* Sample Management Tab */}
          {activeTab === "sample-management" && (
            <div className="space-y-4 sm:space-y-6">
              {/* Mini KPI Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4">
                  <div className="text-xl sm:text-2xl font-semibold text-blue-700">
                    12
                  </div>
                  <div className="text-xs sm:text-sm text-blue-600">
                    Unauthorized creators
                  </div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4">
                  <div className="text-xl sm:text-2xl font-semibold text-green-700">
                    45
                  </div>
                  <div className="text-xs sm:text-sm text-green-600">
                    Available samples
                  </div>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 sm:p-4">
                  <div className="text-xl sm:text-2xl font-semibold text-amber-700">
                    8
                  </div>
                  <div className="text-xs sm:text-sm text-amber-600">
                    Not yet posted
                  </div>
                </div>
              </div>

              {/* Sample Lists */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
                {[
                  "Unauthorized",
                  "Authorized",
                  "Pending",
                  "Removed",
                  "Rejected",
                ].map((status) => (
                  <div
                    key={status}
                    className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4"
                  >
                    <h3 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">
                      {status}
                    </h3>
                    <div className="text-xl sm:text-2xl font-semibold text-gray-700 mb-1">
                      {Math.floor(Math.random() * 20)}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-500">
                      creators
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Performance Tab */}
          {activeTab === "performance" && (
            <div className="space-y-4 sm:space-y-6">
              {/* Collaboration Metrics */}
              <SectionCard title="Collaboration Metrics">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  <InlineStat
                    label="Total Creators"
                    value={campaign.metrics.creatorsCount}
                    type="number"
                  />
                  <InlineStat
                    label="Creators with Sales"
                    value={campaign.metrics.creatorsWithSales}
                    type="number"
                  />
                  <InlineStat
                    label="Products with Sales"
                    value={campaign.metrics.productsWithSales}
                    type="number"
                  />
                  <InlineStat
                    label="Paid Orders"
                    value={campaign.metrics.paidOrders}
                    type="number"
                  />
                </div>
              </SectionCard>

              {/* Payment Metrics */}
              <SectionCard title="Payment Metrics">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  <InlineStat
                    label="Est. Commission Base"
                    value={campaign.metrics.estCommissionBase}
                    type="currency"
                  />
                  <InlineStat
                    label="Est. Affiliate Commission"
                    value={campaign.metrics.estAffiliateCommission}
                    type="currency"
                  />
                  <InlineStat
                    label="Actual Commission Base"
                    value={campaign.metrics.actualCommissionBase}
                    type="currency"
                  />
                  <InlineStat
                    label="Actual Affiliate Commission"
                    value={campaign.metrics.actualAffiliateCommission}
                    type="currency"
                  />
                </div>
              </SectionCard>

              {/* Product Performance */}
              <SectionCard
                title="Product Performance"
                actions={
                  <button className="px-3 py-1 text-xs sm:text-sm bg-blue-600 text-white rounded hover:bg-blue-700">
                    Custom Metrics
                  </button>
                }
              >
                <div className="text-center py-6 sm:py-8 text-gray-500">
                  <div className="text-3xl sm:text-4xl mb-2">📊</div>
                  <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">
                    No performance data yet
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600">
                    Product performance metrics will appear here once sales
                    begin.
                  </p>
                </div>
              </SectionCard>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
