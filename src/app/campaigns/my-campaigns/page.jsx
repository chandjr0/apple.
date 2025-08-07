"use client";
import { useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus, BarChart3, TrendingUp, Users, DollarSign } from "lucide-react";
import { mockMyCampaigns } from "@/lib/mock/myCampaigns";
import { useToast } from "@/components/common/Toast";
import ConfirmModal from "@/components/common/ConfirmModal";
import KpiStrip from "@/components/campaigns/my/KpiStrip";
import CampaignFilters from "@/components/campaigns/my/CampaignFilters";
import CampaignTable from "@/components/campaigns/my/CampaignTable";

export default function MyCampaignsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    campaign: null,
  });
  const [filters, setFilters] = useState({
    q: searchParams.get("q") || "",
    status: searchParams.get("status") || "",
    market: searchParams.get("market") || "",
    reg: searchParams.get("reg") || "",
    publish: searchParams.get("publish") || "",
    page: parseInt(searchParams.get("page")) || 1,
    pageSize: parseInt(searchParams.get("pageSize")) || 10,
    sort: searchParams.get("sort")
      ? JSON.parse(searchParams.get("sort"))
      : { key: "createdAt", direction: "desc" },
  });

  // Load campaigns
  useEffect(() => {
    const loadCampaigns = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 600));
      setCampaigns(mockMyCampaigns);
      setLoading(false);
    };

    loadCampaigns();
  }, []);

  // Filter and sort campaigns
  const filteredAndSortedCampaigns = useMemo(() => {
    let filtered = [...campaigns];

    // Search filter
    if (filters.q) {
      const query = filters.q.toLowerCase();
      filtered = filtered.filter(
        (campaign) =>
          campaign.name.toLowerCase().includes(query) ||
          campaign.id.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (filters.status) {
      filtered = filtered.filter(
        (campaign) => campaign.status === filters.status
      );
    }

    // Market filter
    if (filters.market) {
      filtered = filtered.filter(
        (campaign) => campaign.market === filters.market
      );
    }

    // Registration period filter
    if (filters.reg) {
      const now = new Date();
      const sevenDaysFromNow = new Date(
        now.getTime() + 7 * 24 * 60 * 60 * 1000
      );

      filtered = filtered.filter((campaign) => {
        const registrationEnd = new Date(campaign.registrationEnd);

        switch (filters.reg) {
          case "Active now":
            return (
              now >= new Date(campaign.registrationStart) &&
              now <= registrationEnd
            );
          case "Ending in 7 days":
            return (
              registrationEnd <= sevenDaysFromNow && registrationEnd >= now
            );
          default:
            return true;
        }
      });
    }

    // Publish filter
    if (filters.publish) {
      filtered = filtered.filter((campaign) => {
        switch (filters.publish) {
          case "Published":
            return campaign.publish === true;
          case "Unpublished":
            return campaign.publish === false;
          default:
            return true;
        }
      });
    }

    // Sort
    if (filters.sort) {
      filtered.sort((a, b) => {
        let aValue = a[filters.sort.key];
        let bValue = b[filters.sort.key];

        // Handle date sorting
        if (
          filters.sort.key.includes("Date") ||
          filters.sort.key === "createdAt"
        ) {
          aValue = new Date(aValue).getTime();
          bValue = new Date(bValue).getTime();
        }

        // Handle string sorting
        if (typeof aValue === "string") {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }

        if (filters.sort.direction === "asc") {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
    }

    return filtered;
  }, [campaigns, filters]);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== "" && value !== null && value !== undefined) {
        if (typeof value === "object") {
          params.set(key, JSON.stringify(value));
        } else {
          params.set(key, value.toString());
        }
      }
    });

    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", newUrl);
  }, [filters]);

  const handleFiltersChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleCreateCampaign = () => {
    router.push("/campaigns/my-campaigns/create");
  };

  const handleViewCampaign = (campaign) => {
    router.push(`/campaigns/my-campaigns/${campaign.id}`);
  };

  const handleEditCampaign = (campaign) => {
    router.push(`/campaigns/my-campaigns/${campaign.id}/edit`);
  };

  const handleDeleteCampaign = (campaign) => {
    setDeleteModal({ isOpen: true, campaign });
  };

  const confirmDelete = () => {
    const { campaign } = deleteModal;
    if (campaign) {
      setCampaigns((prev) => prev.filter((c) => c.id !== campaign.id));
      showToast({
        title: "Campaign deleted",
        description: `${campaign.name} has been deleted successfully.`,
        variant: "success",
      });
    }
    setDeleteModal({ isOpen: false, campaign: null });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, campaign: null });
  };

  const handleSort = (key) => {
    setFilters((prev) => ({
      ...prev,
      sort: {
        key,
        direction:
          prev.sort?.key === key && prev.sort?.direction === "asc"
            ? "desc"
            : "asc",
      },
    }));
  };

  // Calculate KPIs from filtered data
  const kpis = {
    total: filteredAndSortedCampaigns.length,
    ready: filteredAndSortedCampaigns.filter((c) => c.status === "Ready")
      .length,
    upcoming: filteredAndSortedCampaigns.filter((c) => c.status === "Upcoming")
      .length,
    ongoing: filteredAndSortedCampaigns.filter((c) => c.status === "Ongoing")
      .length,
    closed: filteredAndSortedCampaigns.filter((c) => c.status === "Closed")
      .length,
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      {/* Intro Panel */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-4 sm:p-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold mb-2">My Campaigns</h1>
            <p className="text-blue-100 text-sm sm:text-base">
              Create and manage your affiliate campaigns. Track performance and
              optimize for better results.
            </p>
          </div>
          <button
            onClick={handleCreateCampaign}
            className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm sm:text-base"
          >
            <Plus className="h-4 w-4" />
            Create Campaign
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <KpiStrip kpis={kpis} loading={loading} />

      {/* Filters */}
      <CampaignFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        loading={loading}
      />

      {/* Campaigns Table */}
      <CampaignTable
        campaigns={filteredAndSortedCampaigns}
        loading={loading}
        onView={handleViewCampaign}
        onEdit={handleEditCampaign}
        onDelete={handleDeleteCampaign}
        sortConfig={filters.sort}
        onSort={handleSort}
      />

      {/* Empty State */}
      {!loading && filteredAndSortedCampaigns.length === 0 && (
        <div className="bg-white border border-gray-200 rounded-xl p-8 sm:p-12 text-center">
          <div className="text-gray-500 mb-4">
            <div className="text-4xl sm:text-6xl mb-4">📋</div>
            <h3 className="text-lg sm:text-xl font-medium text-gray-900 mb-2">
              {campaigns.length === 0
                ? "No campaigns yet"
                : "No campaigns found"}
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mb-6">
              {campaigns.length === 0
                ? "Create your first campaign to start working with creators and driving sales."
                : "Try adjusting your filters to see more campaigns."}
            </p>
            {campaigns.length === 0 && (
              <button
                onClick={handleCreateCampaign}
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm sm:text-base"
              >
                <Plus className="h-4 w-4" />
                Create your first campaign
              </button>
            )}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title="Delete Campaign"
        message={`Are you sure you want to delete "${deleteModal.campaign?.name}"? This action cannot be undone.`}
        confirmText="Delete Campaign"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
}
