"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Plus,
  Eye,
  BarChart3,
  Copy,
  MoreHorizontal,
  SlidersHorizontal,
  ChevronDown,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  Calendar,
  Users,
  DollarSign,
  Package,
  X,
} from "lucide-react";
import {
  sampleCampaigns,
  getStatusColor,
  formatDate,
} from "@/constants/constants";
import { cn } from "@/lib/utils";
import Modal from "@/components/ui/Modal";

export default function MyCampaignsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [campaignToDelete, setCampaignToDelete] = useState(null);
  const [campaignToPublish, setCampaignToPublish] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createForm, setCreateForm] = useState({
    name: "",
    description: "",
    registrationStart: "",
    registrationEnd: "",
    campaignStart: "",
    campaignEnd: "",
  });
  const [createErrors, setCreateErrors] = useState({});
  const [createSuccess, setCreateSuccess] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const dropdownRefs = useRef({});
  const [showDataModal, setShowDataModal] = useState(false);
  const [dataModalCampaign, setDataModalCampaign] = useState(null);
  const [campaigns, setCampaigns] = useState([...sampleCampaigns]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (openDropdownId && dropdownRefs.current[openDropdownId]) {
        if (!dropdownRefs.current[openDropdownId].contains(event.target)) {
          setOpenDropdownId(null);
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdownId]);

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch =
      searchQuery === "" ||
      campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.id.includes(searchQuery);

    const matchesStatus =
      statusFilter === "All Status" || campaign.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handlePublishToggle = (campaign) => {
    setCampaignToPublish(campaign);
    setShowPublishModal(true);
  };

  const confirmPublish = () => {
    if (campaignToPublish) {
      campaignToPublish.isPublished = !campaignToPublish.isPublished;
      setShowPublishModal(false);
      setCampaignToPublish(null);
    }
  };

  const handleDelete = (campaign) => {
    setCampaignToDelete(campaign);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (campaignToDelete) {
      // In a real app, this would delete the campaign
      console.log("Deleting campaign:", campaignToDelete.id);
      setShowDeleteModal(false);
      setCampaignToDelete(null);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  const handleViewDetails = (campaign) => {
    setSelectedCampaign(campaign);
    setShowDetailsModal(true);
  };

  const handleDeleteCampaign = (campaignId) => {
    const campaignToDelete = sampleCampaigns.find((c) => c.id === campaignId);
    if (campaignToDelete) {
      setCampaignToDelete(campaignToDelete);
      setShowDeleteModal(true);
    }
  };

  const handleCreateInput = (field, value) => {
    setCreateForm((prev) => ({ ...prev, [field]: value }));
    if (createErrors[field]) {
      setCreateErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateCreateForm = () => {
    const errors = {};
    if (!createForm.name.trim()) errors.name = "Campaign name is required";
    if (!createForm.description.trim())
      errors.description = "Description is required";
    if (!createForm.registrationStart)
      errors.registrationStart = "Registration start date is required";
    if (!createForm.registrationEnd)
      errors.registrationEnd = "Registration end date is required";
    if (!createForm.campaignStart)
      errors.campaignStart = "Campaign start date is required";
    if (!createForm.campaignEnd)
      errors.campaignEnd = "Campaign end date is required";
    setCreateErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (validateCreateForm()) {
      // Add new campaign to state (frontend only)
      const newCampaign = {
        id: Date.now().toString(),
        name: createForm.name,
        status: "Ongoing",
        isPublished: false,
        registrationPeriod: {
          start: createForm.registrationStart,
          end: createForm.registrationEnd,
        },
        campaignPeriod: {
          start: createForm.campaignStart,
          end: createForm.campaignEnd,
        },
        pendingProducts: 0,
        approvedProducts: 0,
        description: createForm.description,
        agency: "Appledot Studio",
        commissionRate: "--",
      };
      setCampaigns([newCampaign, ...campaigns]);
      setCreateSuccess(true);
    }
  };

  const handleViewData = (campaign) => {
    setDataModalCampaign(campaign);
    setShowDataModal(true);
  };

  return (
    <div className="p-4 lg:p-6">
      {/* Header */}
      <div className="mb-4 lg:mb-6">
        <h1 className="text-xl lg:text-2xl font-semibold text-gray-900">
          My campaigns
        </h1>
      </div>

      {/* Search and Filters */}
      <div className="mb-4 lg:mb-6 flex flex-col lg:flex-row lg:items-center space-y-3 lg:space-y-0 lg:space-x-4">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search campaign ID or campaign name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <button
          className="w-full lg:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center lg:justify-start space-x-2"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="w-4 h-4" />
          <span>Create Campaign</span>
        </button>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Campaign name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Publish
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Registration period
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Campaign period
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <span>Pending products</span>
                    <SlidersHorizontal className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Approved products
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCampaigns.map((campaign) => (
                <motion.tr
                  key={campaign.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {campaign.name}
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>ID: {campaign.id}</span>
                        <button
                          className="hover:text-gray-700"
                          onClick={() => copyToClipboard(campaign.id)}
                          title="Copy ID"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={cn(
                        "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                        getStatusColor(campaign.status)
                      )}
                    >
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={campaign.isPublished}
                        onChange={() => handlePublishToggle(campaign)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(campaign.registrationPeriod.start)} -{" "}
                    {formatDate(campaign.registrationPeriod.end)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(campaign.campaignPeriod.start)} -{" "}
                    {formatDate(campaign.campaignPeriod.end)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.pendingProducts > 0
                      ? campaign.pendingProducts
                      : "--"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.approvedProducts}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-3">
                      <button
                        className="text-blue-600 hover:text-blue-900 flex items-center"
                        onClick={() => handleViewData(campaign)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View data
                      </button>
                      <div
                        className="relative"
                        ref={(el) => (dropdownRefs.current[campaign.id] = el)}
                      >
                        <button
                          className="text-gray-400 hover:text-gray-600"
                          onClick={() =>
                            setOpenDropdownId(
                              openDropdownId === campaign.id
                                ? null
                                : campaign.id
                            )
                          }
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                        {openDropdownId === campaign.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-10">
                            <div className="py-1">
                              <button
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                onClick={() => {
                                  setOpenDropdownId(
                                    null
                                  ); /* Add edit logic here */
                                }}
                              >
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Campaign
                              </button>
                              <button
                                className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                onClick={() => {
                                  setOpenDropdownId(null);
                                  handleDelete(campaign);
                                }}
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Campaign
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {filteredCampaigns.map((campaign) => (
          <motion.div
            key={campaign.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg border border-gray-200 p-4 space-y-3"
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-sm font-medium text-gray-900 mb-1">
                  {campaign.name}
                </h3>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <span>ID: {campaign.id}</span>
                  <button
                    className="hover:text-gray-700"
                    onClick={() => copyToClipboard(campaign.id)}
                    title="Copy ID"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <span
                className={cn(
                  "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                  getStatusColor(campaign.status)
                )}
              >
                {campaign.status}
              </span>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-gray-500">Registration:</span>
                <p className="text-gray-900 font-medium">
                  {formatDate(campaign.registrationPeriod.start)} -{" "}
                  {formatDate(campaign.registrationPeriod.end)}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Campaign:</span>
                <p className="text-gray-900 font-medium">
                  {formatDate(campaign.campaignPeriod.start)} -{" "}
                  {formatDate(campaign.campaignPeriod.end)}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Pending:</span>
                <p className="text-gray-900 font-medium">
                  {campaign.pendingProducts > 0
                    ? campaign.pendingProducts
                    : "--"}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Approved:</span>
                <p className="text-gray-900 font-medium">
                  {campaign.approvedProducts}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <div className="flex items-center space-x-2">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={campaign.isPublished}
                    onChange={() => handlePublishToggle(campaign)}
                  />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[1px] after:left-[1px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
                <span className="text-xs text-gray-500">Published</span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  className="text-blue-600 hover:text-blue-900 flex items-center text-xs"
                  onClick={() => handleViewData(campaign)}
                >
                  <Eye className="w-3 h-3 mr-1" />
                  View
                </button>
                <div className="relative">
                  <button
                    className="text-gray-400 hover:text-gray-600 p-1"
                    onClick={() =>
                      setOpenDropdownId(
                        openDropdownId === campaign.id ? null : campaign.id
                      )
                    }
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                  {openDropdownId === campaign.id && (
                    <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg border border-gray-200 z-10">
                      <div className="py-1">
                        <button
                          className="flex items-center w-full px-3 py-2 text-xs text-gray-700 hover:bg-gray-100"
                          onClick={() => {
                            setOpenDropdownId(null);
                          }}
                        >
                          <Edit className="w-3 h-3 mr-2" />
                          Edit
                        </button>
                        <button
                          className="flex items-center w-full px-3 py-2 text-xs text-red-600 hover:bg-gray-100"
                          onClick={() => {
                            setOpenDropdownId(null);
                            handleDelete(campaign);
                          }}
                        >
                          <Trash2 className="w-3 h-3 mr-2" />
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-4 right-4 lg:bottom-6 lg:right-6 w-12 h-12 lg:w-14 lg:h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-colors flex items-center justify-center z-10">
        <Plus className="w-5 h-5 lg:w-6 lg:h-6" />
      </button>

      {/* Campaign Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title="Campaign Details"
        size="lg"
      >
        {selectedCampaign && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {selectedCampaign.name}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-500">
                      Campaign ID:
                    </span>
                    <span className="text-sm text-gray-900">
                      {selectedCampaign.id}
                    </span>
                    <button
                      onClick={() => copyToClipboard(selectedCampaign.id)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-500">
                      Status:
                    </span>
                    <span
                      className={cn(
                        "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                        getStatusColor(selectedCampaign.status)
                      )}
                    >
                      {selectedCampaign.status}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-500">
                      Agency:
                    </span>
                    <span className="text-sm text-gray-900">
                      {selectedCampaign.agency}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-500">
                      Commission Rate:
                    </span>
                    <span className="text-sm text-gray-900">
                      {selectedCampaign.commissionRate}
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">
                  Description
                </h4>
                <p className="text-sm text-gray-600">
                  {selectedCampaign.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Registration Period
                </h4>
                <p className="text-sm text-gray-600">
                  {formatDate(selectedCampaign.registrationPeriod.start)} -{" "}
                  {formatDate(selectedCampaign.registrationPeriod.end)}
                </p>
              </div>
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Campaign Period
                </h4>
                <p className="text-sm text-gray-600">
                  {formatDate(selectedCampaign.campaignPeriod.start)} -{" "}
                  {formatDate(selectedCampaign.campaignPeriod.end)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Package className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">
                    Pending Products
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-900 mt-2">
                  {selectedCampaign.pendingProducts}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-900">
                    Approved Products
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-900 mt-2">
                  {selectedCampaign.approvedProducts}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-900">
                    Commission Rate
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-900 mt-2">
                  {selectedCampaign.commissionRate}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Publish Confirmation Modal */}
      <Modal
        isOpen={showPublishModal}
        onClose={() => setShowPublishModal(false)}
        title={
          campaignToPublish?.isPublished
            ? "Unpublish Campaign"
            : "Publish Campaign"
        }
        size="sm"
      >
        {campaignToPublish && (
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              {campaignToPublish.isPublished ? (
                <AlertCircle className="w-6 h-6 text-yellow-500" />
              ) : (
                <CheckCircle className="w-6 h-6 text-green-500" />
              )}
              <div>
                <p className="text-gray-900">
                  Are you sure you want to{" "}
                  {campaignToPublish.isPublished ? "unpublish" : "publish"} the
                  campaign
                </p>
                <p className="font-medium text-gray-900">
                  "{campaignToPublish.name}"?
                </p>
              </div>
            </div>
            <div className="flex space-x-3 pt-4">
              <button
                onClick={() => setShowPublishModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmPublish}
                className={cn(
                  "flex-1 px-4 py-2 rounded-lg text-white",
                  campaignToPublish.isPublished
                    ? "bg-yellow-600 hover:bg-yellow-700"
                    : "bg-green-600 hover:bg-green-700"
                )}
              >
                {campaignToPublish.isPublished ? "Unpublish" : "Publish"}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Campaign"
        size="sm"
      >
        {campaignToDelete && (
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <AlertCircle className="w-6 h-6 text-red-500" />
              <div>
                <p className="text-gray-900">
                  Are you sure you want to delete the campaign
                </p>
                <p className="font-medium text-gray-900">
                  "{campaignToDelete.name}"?
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="flex space-x-3 pt-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete Campaign
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Create Campaign Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setCreateSuccess(false);
        }}
        title={createSuccess ? "Success" : "Create Campaign"}
        size="lg"
      >
        {createSuccess ? (
          <div className="text-center">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Campaign Created!</h2>
            <p className="text-gray-600 mb-4">
              This is a frontend-only demo. No campaign was actually created.
            </p>
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              onClick={() => {
                setShowCreateModal(false);
                setCreateSuccess(false);
              }}
            >
              Close
            </button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleCreateSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Campaign Name *
              </label>
              <input
                type="text"
                value={createForm.name}
                onChange={(e) => handleCreateInput("name", e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${
                  createErrors.name ? "border-red-300" : "border-gray-300"
                }`}
                placeholder="Enter campaign name"
              />
              {createErrors.name && (
                <p className="text-sm text-red-600 mt-1">{createErrors.name}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description *
              </label>
              <textarea
                value={createForm.description}
                onChange={(e) =>
                  handleCreateInput("description", e.target.value)
                }
                rows={3}
                className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${
                  createErrors.description
                    ? "border-red-300"
                    : "border-gray-300"
                }`}
                placeholder="Describe your campaign"
              />
              {createErrors.description && (
                <p className="text-sm text-red-600 mt-1">
                  {createErrors.description}
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Registration Start *
                </label>
                <input
                  type="date"
                  value={createForm.registrationStart}
                  onChange={(e) =>
                    handleCreateInput("registrationStart", e.target.value)
                  }
                  className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${
                    createErrors.registrationStart
                      ? "border-red-300"
                      : "border-gray-300"
                  }`}
                />
                {createErrors.registrationStart && (
                  <p className="text-sm text-red-600 mt-1">
                    {createErrors.registrationStart}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Registration End *
                </label>
                <input
                  type="date"
                  value={createForm.registrationEnd}
                  onChange={(e) =>
                    handleCreateInput("registrationEnd", e.target.value)
                  }
                  className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${
                    createErrors.registrationEnd
                      ? "border-red-300"
                      : "border-gray-300"
                  }`}
                />
                {createErrors.registrationEnd && (
                  <p className="text-sm text-red-600 mt-1">
                    {createErrors.registrationEnd}
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Campaign Start *
                </label>
                <input
                  type="date"
                  value={createForm.campaignStart}
                  onChange={(e) =>
                    handleCreateInput("campaignStart", e.target.value)
                  }
                  className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${
                    createErrors.campaignStart
                      ? "border-red-300"
                      : "border-gray-300"
                  }`}
                />
                {createErrors.campaignStart && (
                  <p className="text-sm text-red-600 mt-1">
                    {createErrors.campaignStart}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Campaign End *
                </label>
                <input
                  type="date"
                  value={createForm.campaignEnd}
                  onChange={(e) =>
                    handleCreateInput("campaignEnd", e.target.value)
                  }
                  className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${
                    createErrors.campaignEnd
                      ? "border-red-300"
                      : "border-gray-300"
                  }`}
                />
                {createErrors.campaignEnd && (
                  <p className="text-sm text-red-600 mt-1">
                    {createErrors.campaignEnd}
                  </p>
                )}
              </div>
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Create
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* Campaign Data Modal */}
      <Modal
        isOpen={showDataModal}
        onClose={() => setShowDataModal(false)}
        title="Campaign Data"
        size="md"
      >
        {dataModalCampaign && (
          <div className="space-y-4">
            <div>
              <span className="block text-sm text-gray-500">Campaign Name</span>
              <span className="font-semibold text-gray-900">
                {dataModalCampaign.name}
              </span>
            </div>
            <div>
              <span className="block text-sm text-gray-500">ID</span>
              <span className="text-gray-900">{dataModalCampaign.id}</span>
            </div>
            <div>
              <span className="block text-sm text-gray-500">Status</span>
              <span
                className={cn(
                  "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                  getStatusColor(dataModalCampaign.status)
                )}
              >
                {dataModalCampaign.status}
              </span>
            </div>
            <div>
              <span className="block text-sm text-gray-500">
                Registration Period
              </span>
              <span className="text-gray-900">
                {formatDate(dataModalCampaign.registrationPeriod.start)} -{" "}
                {formatDate(dataModalCampaign.registrationPeriod.end)}
              </span>
            </div>
            <div>
              <span className="block text-sm text-gray-500">
                Campaign Period
              </span>
              <span className="text-gray-900">
                {formatDate(dataModalCampaign.campaignPeriod.start)} -{" "}
                {formatDate(dataModalCampaign.campaignPeriod.end)}
              </span>
            </div>
            <div>
              <span className="block text-sm text-gray-500">
                Pending Products
              </span>
              <span className="text-gray-900">
                {dataModalCampaign.pendingProducts}
              </span>
            </div>
            <div>
              <span className="block text-sm text-gray-500">
                Approved Products
              </span>
              <span className="text-gray-900">
                {dataModalCampaign.approvedProducts}
              </span>
            </div>
            {dataModalCampaign.description && (
              <div>
                <span className="block text-sm text-gray-500">Description</span>
                <span className="text-gray-900">
                  {dataModalCampaign.description}
                </span>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
