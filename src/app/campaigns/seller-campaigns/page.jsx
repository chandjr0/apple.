"use client";
import { useState, useEffect, useMemo } from "react";
import { ToastProvider, useToast } from "@/components/common/Toast";
import KpiStrip from "@/components/campaigns/seller/KpiStrip";
import CampaignFilters from "@/components/campaigns/seller/CampaignFilters";
import CampaignTable from "@/components/campaigns/seller/CampaignTable";
import { mockSellerCampaigns } from "@/lib/mock/sellerCampaigns";

function SellerCampaignsContent() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    q: "",
    campaignType: "All",
    commissionMin: null,
    commissionMax: null,
    dateShortcut: null,
    exclusives: [],
  });
  const [table, setTable] = useState({
    page: 1,
    pageSize: 10,
    sort: { key: "registrationEnd", dir: "desc" },
  });

  const { show } = useToast();

  // Load campaigns on mount
  useEffect(() => {
    const loadCampaigns = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      setCampaigns(mockSellerCampaigns);
      setLoading(false);
    };

    loadCampaigns();
  }, []);

  // Filter campaigns based on current filters
  const filteredCampaigns = useMemo(() => {
    console.log("Filtering campaigns with filters:", filters);
    const filtered = campaigns.filter((campaign) => {
      // Search filter
      if (filters.q) {
        const searchTerm = filters.q.toLowerCase();
        const searchable =
          `${campaign.id} ${campaign.seller.name} ${campaign.campaignName}`.toLowerCase();
        if (!searchable.includes(searchTerm)) return false;
      }

      // Campaign type filter
      if (
        filters.campaignType !== "All" &&
        campaign.campaignType !== filters.campaignType
      ) {
        return false;
      }

      // Commission range filter
      if (
        filters.commissionMin &&
        campaign.commissionMax < filters.commissionMin
      ) {
        return false;
      }
      if (
        filters.commissionMax &&
        campaign.commissionMin > filters.commissionMax
      ) {
        return false;
      }

      // Date shortcuts filter
      if (filters.dateShortcut) {
        const now = new Date();
        const registrationEnd = new Date(campaign.registrationEnd);
        const registrationStart = new Date(campaign.registrationStart);

        switch (filters.dateShortcut) {
          case "active":
            const campaignStart = new Date(campaign.campaignStart);
            const campaignEnd = new Date(campaign.campaignEnd);
            if (campaignStart > now || campaignEnd < now) return false;
            break;
          case "ending7":
            const sevenDaysFromNow = new Date(
              now.getTime() + 7 * 24 * 60 * 60 * 1000
            );
            if (registrationEnd > sevenDaysFromNow) return false;
            break;
          case "thismonth":
            const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
            const nextMonth = new Date(
              now.getFullYear(),
              now.getMonth() + 1,
              1
            );
            if (registrationStart >= nextMonth || registrationEnd < thisMonth)
              return false;
            break;
        }
      }

      // Exclusives filter
      if (filters.exclusives.length > 0) {
        const hasExclusive = filters.exclusives.some((exclusive) => {
          if (exclusive === "None") {
            return campaign.exclusives.length === 0;
          }
          return campaign.exclusives.includes(exclusive);
        });
        if (!hasExclusive) return false;
      }

      return true;
    });
    console.log("Filtered campaigns count:", filtered.length);
    return filtered;
  }, [campaigns, filters]);

  // Calculate campaign status based on registration period
  const calculateCampaignStatus = (campaign) => {
    const now = new Date();
    const registrationStart = new Date(campaign.registrationStart);
    const registrationEnd = new Date(campaign.registrationEnd);

    if (registrationStart > now) {
      return "Upcoming";
    } else if (registrationEnd < now) {
      return "Closed";
    } else {
      return "Open";
    }
  };

  // Sort filtered campaigns
  const sortedCampaigns = useMemo(() => {
    return [...filteredCampaigns].sort((a, b) => {
      const { key, dir } = table.sort;
      let aValue = a[key];
      let bValue = b[key];

      // If sorting by status, use calculated status
      if (key === "status") {
        aValue = calculateCampaignStatus(a);
        bValue = calculateCampaignStatus(b);
      }

      let comparison = 0;
      if (typeof aValue === "string") {
        comparison = aValue.localeCompare(bValue);
      } else if (typeof aValue === "number") {
        comparison = aValue - bValue;
      } else if (aValue instanceof Date) {
        comparison = aValue.getTime() - bValue.getTime();
      }

      return dir === "desc" ? -comparison : comparison;
    });
  }, [filteredCampaigns, table.sort]);

  // Calculate KPI counts
  const kpiCounts = useMemo(() => {
    const now = new Date();
    const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    return {
      total: campaigns.length,
      openToAll: campaigns.filter((c) => c.campaignType === "Open to all")
        .length,
      targeted: campaigns.filter((c) => c.campaignType === "Targeted").length,
      active: campaigns.filter((c) => {
        const start = new Date(c.campaignStart);
        const end = new Date(c.campaignEnd);
        return start <= now && end >= now;
      }).length,
      endingSoon: campaigns.filter((c) => {
        const end = new Date(c.registrationEnd);
        return end <= sevenDaysFromNow && calculateCampaignStatus(c) === "Open";
      }).length,
    };
  }, [campaigns]);

  // Handle filter changes
  const handleFiltersChange = (newFilters) => {
    console.log("Filter change:", newFilters);
    setFilters((prev) => {
      const updated = { ...prev, ...newFilters };
      console.log("Updated filters:", updated);
      return updated;
    });
    setTable((prev) => ({ ...prev, page: 1 })); // Reset to page 1
  };

  const handleClearFilters = () => {
    setFilters({
      q: "",
      campaignType: "All",
      commissionMin: null,
      commissionMax: null,
      dateShortcut: null,
      exclusives: [],
    });
    setTable((prev) => ({ ...prev, page: 1 }));
  };

  // Handle table changes
  const handleTableChange = (newTable) => {
    setTable((prev) => ({ ...prev, ...newTable }));
  };

  // Handle CSV export
  const handleExportCSV = () => {
    const headers = [
      "ID",
      "Seller",
      "Campaign Name",
      "Type",
      "Registration Start",
      "Registration End",
      "Campaign Start",
      "Campaign End",
      "Commission Min",
      "Commission Max",
      "Status",
      "Exclusives",
    ];

    const csvContent = [
      headers.join(","),
      ...sortedCampaigns.map((campaign) =>
        [
          campaign.id,
          campaign.seller.name,
          `"${campaign.campaignName}"`,
          campaign.campaignType,
          campaign.registrationStart,
          campaign.registrationEnd,
          campaign.campaignStart,
          campaign.campaignEnd,
          campaign.commissionMin,
          campaign.commissionMax,
          campaign.status,
          campaign.exclusives.join(";"),
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "seller-campaigns.csv";
    a.click();
    window.URL.revokeObjectURL(url);

    show({
      title: "Export Complete",
      description: "CSV file has been downloaded successfully.",
      variant: "success",
    });
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
          Seller Campaigns
        </h1>
        <p className="text-sm sm:text-base text-gray-600 mt-2">
          Discover and join campaigns from sellers across the platform.
        </p>
      </div>

      {/* KPI Strip */}
      <KpiStrip kpis={kpiCounts} loading={loading} />

      {/* Filters */}
      <CampaignFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onClearFilters={handleClearFilters}
      />

      {/* Campaign Table */}
      <CampaignTable
        campaigns={sortedCampaigns}
        loading={loading}
        table={table}
        onTableChange={handleTableChange}
        onExportCSV={handleExportCSV}
      />
    </div>
  );
}

export default function SellerCampaignsPage() {
  return (
    <ToastProvider>
      <SellerCampaignsContent />
    </ToastProvider>
  );
}
