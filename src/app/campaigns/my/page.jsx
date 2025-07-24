"use client";
import { useState } from "react";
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
import { sampleCampaigns, getStatusColor, formatDate } from "@/constants/constants";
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

  const filteredCampaigns = sampleCampaigns.filter((campaign) => {
    const matchesSearch =
      searchQuery === "" ||
      campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.id.includes(searchQuery);
    
    const matchesStatus = statusFilter === "All Status" || campaign.status === statusFilter;
    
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
    const campaignToDelete = sampleCampaigns.find(c => c.id === campaignId);
    if (campaignToDelete) {
      setCampaignToDelete(campaignToDelete);
      setShowDeleteModal(true);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">My campaigns</h1>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex items-center space-x-4">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search campaign ID or campaign name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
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

        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Create Campaign</span>
        </button>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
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
                    <span className={cn(
                      "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                      getStatusColor(campaign.status)
                    )}>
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
                    {formatDate(campaign.registrationPeriod.start)} - {formatDate(campaign.registrationPeriod.end)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(campaign.campaignPeriod.start)} - {formatDate(campaign.campaignPeriod.end)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.pendingProducts > 0 ? campaign.pendingProducts : "--"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.approvedProducts}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-3">
                      <button 
                        className="text-blue-600 hover:text-blue-900"
                        onClick={() => handleViewDetails(campaign)}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-blue-600 hover:text-blue-900">View data</button>
                      <div className="relative">
                        <button className="text-gray-400 hover:text-gray-600">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-10">
                          <div className="py-1">
                            <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                              <Edit className="w-4 h-4 mr-2" />
                              Edit Campaign
                            </button>
                            <button 
                              className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                              onClick={() => handleDelete(campaign)}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete Campaign
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-colors flex items-center justify-center">
        <Plus className="w-6 h-6" />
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
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{selectedCampaign.name}</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-500">Campaign ID:</span>
                    <span className="text-sm text-gray-900">{selectedCampaign.id}</span>
                    <button 
                      onClick={() => copyToClipboard(selectedCampaign.id)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-500">Status:</span>
                    <span className={cn(
                      "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                      getStatusColor(selectedCampaign.status)
                    )}>
                      {selectedCampaign.status}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-500">Agency:</span>
                    <span className="text-sm text-gray-900">{selectedCampaign.agency}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-500">Commission Rate:</span>
                    <span className="text-sm text-gray-900">{selectedCampaign.commissionRate}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Description</h4>
                <p className="text-sm text-gray-600">{selectedCampaign.description}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Registration Period
                </h4>
                <p className="text-sm text-gray-600">
                  {formatDate(selectedCampaign.registrationPeriod.start)} - {formatDate(selectedCampaign.registrationPeriod.end)}
                </p>
              </div>
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Campaign Period
                </h4>
                <p className="text-sm text-gray-600">
                  {formatDate(selectedCampaign.campaignPeriod.start)} - {formatDate(selectedCampaign.campaignPeriod.end)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Package className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">Pending Products</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 mt-2">{selectedCampaign.pendingProducts}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-900">Approved Products</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 mt-2">{selectedCampaign.approvedProducts}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-900">Commission Rate</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 mt-2">{selectedCampaign.commissionRate}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Publish Confirmation Modal */}
      <Modal
        isOpen={showPublishModal}
        onClose={() => setShowPublishModal(false)}
        title={campaignToPublish?.isPublished ? "Unpublish Campaign" : "Publish Campaign"}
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
                  Are you sure you want to {campaignToPublish.isPublished ? 'unpublish' : 'publish'} the campaign
                </p>
                <p className="font-medium text-gray-900">"{campaignToPublish.name}"?</p>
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
                {campaignToPublish.isPublished ? 'Unpublish' : 'Publish'}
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
                <p className="text-gray-900">Are you sure you want to delete the campaign</p>
                <p className="font-medium text-gray-900">"{campaignToDelete.name}"?</p>
                <p className="text-sm text-gray-600 mt-1">This action cannot be undone.</p>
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
    </div>
  );
} 