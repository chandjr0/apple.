"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Mail,
  MessageCircle,
  Phone,
  Clock,
  Star,
} from "lucide-react";
import { ToastProvider, useToast } from "@/components/common/Toast";
import SectionCard from "@/components/common/SectionCard";
import JoinModal from "@/components/campaigns/seller/JoinModal";
import { mockCampaignDetail } from "@/lib/mock/sellerCampaigns";
import { formatDateShort, formatPercent, clsx } from "@/lib/format";

function CampaignDetailContent() {
  const params = useParams();
  const router = useRouter();
  const { show } = useToast();

  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [joined, setJoined] = useState(false); // Mock joined state

  // Load campaign details
  useEffect(() => {
    const loadCampaign = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 400));
      const campaignData = mockCampaignDetail(params.id);
      if (!campaignData) {
        router.push("/campaigns/seller-campaigns");
        return;
      }
      setCampaign(campaignData);
      setLoading(false);
    };

    loadCampaign();
  }, [params.id, router]);

  const handleJoin = async (formData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    show({
      title: "Request Sent",
      description:
        "Request sent to seller. They'll contact you on the email provided.",
      variant: "success",
    });

    setJoined(true);
  };

  const isDeadlineExpired = () => {
    if (!campaign) return false;
    const deadline = new Date(campaign.joinDeadline);
    return deadline < new Date();
  };

  const getDaysUntilDeadline = () => {
    if (!campaign) return 0;
    const deadline = new Date(campaign.joinDeadline);
    const now = new Date();
    const diffTime = deadline - now;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-xl p-6"
              >
                <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!campaign) {
    return null;
  }

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 bg-gray-50 min-h-screen">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Back to campaigns</span>
        <span className="sm:hidden">Back</span>
      </button>

      {/* Sticky Banner */}
      <div className="sticky top-0 z-10 bg-white border border-gray-200 rounded-xl p-3 sm:p-4 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h1 className="text-lg sm:text-xl font-semibold text-gray-900 truncate">
              {campaign.campaignName}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 mt-1">
              by {campaign.shopInfo.name}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
            {!isDeadlineExpired() && (
              <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span className="hidden sm:inline">
                  Join deadline: {formatDateShort(campaign.joinDeadline)}
                </span>
                <span className="sm:hidden">
                  Deadline: {formatDateShort(campaign.joinDeadline)}
                </span>
                {getDaysUntilDeadline() > 0 && (
                  <span className="text-amber-600 font-medium">
                    ({getDaysUntilDeadline()} days left)
                  </span>
                )}
              </div>
            )}
            <button
              onClick={() => setJoinModalOpen(true)}
              disabled={joined || isDeadlineExpired()}
              className={clsx(
                "px-4 sm:px-6 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors w-full sm:w-auto",
                joined
                  ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                  : isDeadlineExpired()
                  ? "bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed"
                  : "bg-blue-600 text-white border border-transparent hover:bg-blue-700"
              )}
            >
              {joined
                ? "Joined"
                : isDeadlineExpired()
                ? "Deadline Expired"
                : "Join Campaign"}
            </button>
          </div>
        </div>
      </div>

      {/* Shop Info */}
      <SectionCard title="Shop Information">
        <div className="flex items-start gap-4">
          <img
            src={campaign.seller.avatarUrl}
            alt={campaign.shopInfo.name}
            className="w-16 h-16 rounded-full"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold text-gray-900">
                {campaign.shopInfo.name}
              </h3>
              <span className="text-sm text-gray-500">
                ({campaign.shopInfo.code})
              </span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm text-gray-600">
                  {campaign.seller.rating}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${campaign.shopInfo.email}`}
                className="flex items-center gap-2 px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Mail className="w-4 h-4" />
                {campaign.shopInfo.email}
              </a>
              <a
                href={`https://wa.me/${campaign.shopInfo.whatsapp.replace(
                  "+",
                  ""
                )}`}
                className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={`tel:${campaign.shopInfo.phone}`}
                className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
              >
                <Phone className="w-4 h-4" />
                {campaign.shopInfo.phone}
              </a>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Campaign Info */}
      <SectionCard title="Campaign Information">
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Objective</h4>
            <p className="text-gray-600">{campaign.campaignInfo.objective}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Description</h4>
            <p className="text-gray-600">{campaign.campaignInfo.description}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                Registration Period
              </h4>
              <p className="text-gray-600">
                {formatDateShort(campaign.campaignInfo.registrationStart)} -{" "}
                {formatDateShort(campaign.campaignInfo.registrationEnd)}
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                Campaign Period
              </h4>
              <p className="text-gray-600">
                {formatDateShort(campaign.campaignInfo.campaignStart)} -{" "}
                {formatDateShort(campaign.campaignInfo.campaignEnd)}
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                Registration Type
              </h4>
              <span
                className={clsx(
                  "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
                  campaign.campaignInfo.registrationType === "Open to all"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-indigo-50 text-indigo-700 border-indigo-200"
                )}
              >
                {campaign.campaignInfo.registrationType}
              </span>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Exclusives</h4>
              <div className="flex flex-wrap gap-1">
                {campaign.campaignInfo.exclusives.length > 0 ? (
                  campaign.campaignInfo.exclusives.map((exclusive, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
                    >
                      {exclusive}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-500 text-sm">None</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Products */}
      <SectionCard
        title="Products"
        actions={
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Search products..."
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-colors">
              Filter
            </button>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Commission
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sample Qty
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {campaign.products.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.thumb}
                        alt={product.title}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {product.title}
                        </div>
                        <div className="text-xs text-gray-500">
                          SKU: {product.skuId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">
                    {formatPercent(product.commissionPercent)}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">
                    {product.sampleQty > 0 ? product.sampleQty : "No samples"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Creator Preferences */}
      <SectionCard title="Creator Preferences">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Category</h4>
            <p className="text-gray-600">{campaign.creatorPrefs.category}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Age Ranges</h4>
            <div className="flex flex-wrap gap-1">
              {campaign.creatorPrefs.ageRanges.map((range, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
                >
                  {range}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Follower Sizes</h4>
            <div className="flex flex-wrap gap-1">
              {campaign.creatorPrefs.followerSizes.map((size, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Content Format</h4>
            <p className="text-gray-600">
              {campaign.creatorPrefs.contentFormat}
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Content Style</h4>
            <p className="text-gray-600">
              {campaign.creatorPrefs.contentStyle}
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Notes</h4>
            <p className="text-gray-600">{campaign.creatorPrefs.notes}</p>
          </div>
        </div>
      </SectionCard>

      {/* Join Modal */}
      <JoinModal
        open={joinModalOpen}
        campaignName={campaign.campaignName}
        joined={joined}
        onClose={() => setJoinModalOpen(false)}
        onSubmit={handleJoin}
      />
    </div>
  );
}

export default function CampaignDetailPage() {
  return (
    <ToastProvider>
      <CampaignDetailContent />
    </ToastProvider>
  );
}
