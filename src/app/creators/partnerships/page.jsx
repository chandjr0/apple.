"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Users, 
  Plus, 
  Search, 
  SlidersHorizontal,
  Calendar,
  DollarSign,
  User,
  CheckCircle,
  AlertCircle,
  X,
  Edit,
  Trash2,
  Eye,
  Mail,
  Phone,
  Globe,
  Star,
  TrendingUp
} from "lucide-react";
import Modal from "@/components/ui/Modal";

// Sample partnerships data
const samplePartnerships = [
  {
    id: "PART001",
    creatorName: "Sarah Chen",
    creatorId: "CR001",
    platform: "Appledot Studio",
    followers: "2.5M",
    engagementRate: "8.5%",
    partnershipType: "Exclusive",
    startDate: "2024-01-15",
    endDate: "2024-12-31",
    status: "Active",
    totalRevenue: "RM 45,250",
    commissionEarned: "RM 6,787.50",
    campaigns: 12,
    products: ["Electronics", "Fashion", "Beauty"],
    contactEmail: "sarah.chen@email.com",
    contactPhone: "+60 12-345-6789",
    notes: "Top performing creator in tech category"
  },
  {
    id: "PART002",
    creatorName: "Mike Rodriguez",
    creatorId: "CR002",
    platform: "Appledot Studio",
    followers: "1.8M",
    engagementRate: "6.2%",
    partnershipType: "Non-Exclusive",
    startDate: "2024-02-01",
    endDate: "2024-07-31",
    status: "Active",
    totalRevenue: "RM 32,100",
    commissionEarned: "RM 4,815",
    campaigns: 8,
    products: ["Home & Garden", "Sports"],
    contactEmail: "mike.rodriguez@email.com",
    contactPhone: "+60 12-345-6790",
    notes: "Seasonal campaign specialist"
  },
  {
    id: "PART003",
    creatorName: "Emma Wilson",
    creatorId: "CR003",
    platform: "Appledot Studio",
    followers: "950K",
    engagementRate: "12.1%",
    partnershipType: "Exclusive",
    startDate: "2024-03-01",
    endDate: "2024-08-31",
    status: "Pending",
    totalRevenue: "RM 0",
    commissionEarned: "RM 0",
    campaigns: 0,
    products: ["Fashion", "Accessories"],
    contactEmail: "emma.wilson@email.com",
    contactPhone: "+60 12-345-6791",
    notes: "New creator onboarding - high potential"
  }
];

const partnershipTypes = [
  "Exclusive",
  "Non-Exclusive",
  "Seasonal",
  "Project-Based"
];

const platforms = [
  "Appledot Studio"
];

const productCategories = [
  "Electronics",
  "Fashion",
  "Beauty",
  "Home & Garden",
  "Sports",
  "Books",
  "Toys",
  "Food & Beverages",
  "Health & Wellness",
  "Automotive"
];

export default function PartnershipsPage() {
  const [partnerships, setPartnerships] = useState(samplePartnerships);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedPartnership, setSelectedPartnership] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [platformFilter, setPlatformFilter] = useState("All Platforms");
  const [showFilters, setShowFilters] = useState(false);

  const [formData, setFormData] = useState({
    creatorName: "",
    creatorId: "",
    platform: "TikTok",
    followers: "",
    engagementRate: "",
    partnershipType: "Non-Exclusive",
    startDate: "",
    endDate: "",
    products: [],
    contactEmail: "",
    contactPhone: "",
    notes: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddPartnership = () => {
    setShowAddModal(true);
    setFormData({
      creatorName: "",
      creatorId: "",
      platform: "TikTok",
      followers: "",
      engagementRate: "",
      partnershipType: "Non-Exclusive",
      startDate: "",
      endDate: "",
      products: [],
      contactEmail: "",
      contactPhone: "",
      notes: ""
    });
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.creatorName.trim()) {
      newErrors.creatorName = "Creator name is required";
    }
    
    if (!formData.creatorId.trim()) {
      newErrors.creatorId = "Creator ID is required";
    }
    
    if (!formData.followers.trim()) {
      newErrors.followers = "Follower count is required";
    }
    
    if (!formData.engagementRate.trim()) {
      newErrors.engagementRate = "Engagement rate is required";
    }
    
    if (!formData.startDate) {
      newErrors.startDate = "Start date is required";
    }
    
    if (!formData.endDate) {
      newErrors.endDate = "End date is required";
    }
    
    if (formData.startDate && formData.endDate && formData.startDate >= formData.endDate) {
      newErrors.endDate = "End date must be after start date";
    }
    
    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = "Contact email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.contactEmail)) {
      newErrors.contactEmail = "Please enter a valid email address";
    }
    
    if (formData.products.length === 0) {
      newErrors.products = "At least one product category is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newPartnership = {
      id: `PART${String(partnerships.length + 1).padStart(3, '0')}`,
      ...formData,
      status: "Pending",
      totalRevenue: "RM 0",
      commissionEarned: "RM 0",
      campaigns: 0
    };
    
    setPartnerships([newPartnership, ...partnerships]);
    setShowAddModal(false);
    setIsSubmitting(false);
  };

  const handleViewDetails = (partnership) => {
    setSelectedPartnership(partnership);
    setShowDetailsModal(true);
  };

  const handleDeletePartnership = (partnershipId) => {
    setPartnerships(partnerships.filter(partnership => partnership.id !== partnershipId));
  };

  const filteredPartnerships = partnerships.filter(partnership => {
    const matchesSearch = partnership.creatorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         partnership.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All Status" || partnership.status === statusFilter;
    const matchesPlatform = platformFilter === "All Platforms" || partnership.platform === platformFilter;
    return matchesSearch && matchesStatus && matchesPlatform;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Expired":
        return "bg-red-100 text-red-800";
      case "Terminated":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPartnershipTypeColor = (type) => {
    switch (type) {
      case "Exclusive":
        return "bg-purple-100 text-purple-800";
      case "Non-Exclusive":
        return "bg-blue-100 text-blue-800";
      case "Seasonal":
        return "bg-orange-100 text-orange-800";
      case "Project-Based":
        return "bg-indigo-100 text-indigo-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Manage Partnerships</h1>
      </div>
      
      {partnerships.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Partnership Management</h3>
          <p className="text-gray-500 mb-6">Manage creator partnerships and collaborations.</p>
          
          <div className="flex items-center justify-center space-x-4">
            <button 
              onClick={handleAddPartnership}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Partnership</span>
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
              <Search className="w-4 h-4" />
              <span>Search Partnerships</span>
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Header Actions */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={handleAddPartnership}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Partnership</span>
                </button>
                
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search partnerships..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
                >
                  <option value="All Status">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Expired">Expired</option>
                  <option value="Terminated">Terminated</option>
                </select>

                <select
                  value={platformFilter}
                  onChange={(e) => setPlatformFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
                >
                  <option value="All Platforms">All Platforms</option>
                  {platforms.map(platform => (
                    <option key={platform} value={platform}>{platform}</option>
                  ))}
                </select>
                
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2 text-gray-700"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Filters</span>
                </button>
              </div>
            </div>
          </div>

          {/* Partnerships Table */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Creator
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Platform
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Reach
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Partnership Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Period
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Performance
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredPartnerships.map((partnership) => (
                    <tr key={partnership.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{partnership.creatorName}</div>
                            <div className="text-sm text-gray-500">{partnership.creatorId}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Globe className="w-4 h-4 text-gray-600" />
                          </div>
                          <span className="ml-2 text-sm text-gray-900">{partnership.platform}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{partnership.followers}</div>
                          <div className="text-sm text-gray-500">{partnership.engagementRate} engagement</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPartnershipTypeColor(partnership.partnershipType)}`}>
                          {partnership.partnershipType}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div>
                          <div>{new Date(partnership.startDate).toLocaleDateString()}</div>
                          <div>to {new Date(partnership.endDate).toLocaleDateString()}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(partnership.status)}`}>
                          {partnership.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div>
                          <div className="font-medium">{partnership.totalRevenue}</div>
                          <div className="text-gray-500">{partnership.campaigns} campaigns</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleViewDetails(partnership)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="text-gray-600 hover:text-gray-900">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeletePartnership(partnership.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Add Partnership Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Partnership"
        size="lg"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Creator Name *
              </label>
              <input
                type="text"
                value={formData.creatorName}
                onChange={(e) => setFormData({...formData, creatorName: e.target.value})}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 ${
                  errors.creatorName ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter creator name"
              />
              {errors.creatorName && (
                <p className="mt-1 text-sm text-red-600">{errors.creatorName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Creator ID *
              </label>
              <input
                type="text"
                value={formData.creatorId}
                onChange={(e) => setFormData({...formData, creatorId: e.target.value})}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 ${
                  errors.creatorId ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter creator ID"
              />
              {errors.creatorId && (
                <p className="mt-1 text-sm text-red-600">{errors.creatorId}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Platform *
              </label>
              <select
                value={formData.platform}
                onChange={(e) => setFormData({...formData, platform: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
              >
                {platforms.map(platform => (
                  <option key={platform} value={platform}>{platform}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Partnership Type *
              </label>
              <select
                value={formData.partnershipType}
                onChange={(e) => setFormData({...formData, partnershipType: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
              >
                {partnershipTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Followers *
              </label>
              <input
                type="text"
                value={formData.followers}
                onChange={(e) => setFormData({...formData, followers: e.target.value})}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 ${
                  errors.followers ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., 2.5M, 1.2K"
              />
              {errors.followers && (
                <p className="mt-1 text-sm text-red-600">{errors.followers}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Engagement Rate *
              </label>
              <input
                type="text"
                value={formData.engagementRate}
                onChange={(e) => setFormData({...formData, engagementRate: e.target.value})}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 ${
                  errors.engagementRate ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., 8.5%"
              />
              {errors.engagementRate && (
                <p className="mt-1 text-sm text-red-600">{errors.engagementRate}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Start Date *
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 ${
                  errors.startDate ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.startDate && (
                <p className="mt-1 text-sm text-red-600">{errors.startDate}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                End Date *
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 ${
                  errors.endDate ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.endDate && (
                <p className="mt-1 text-sm text-red-600">{errors.endDate}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Contact Email *
              </label>
              <input
                type="email"
                value={formData.contactEmail}
                onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 ${
                  errors.contactEmail ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="creator@email.com"
              />
              {errors.contactEmail && (
                <p className="mt-1 text-sm text-red-600">{errors.contactEmail}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Contact Phone
              </label>
              <input
                type="tel"
                value={formData.contactPhone}
                onChange={(e) => setFormData({...formData, contactPhone: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                placeholder="+60 12-345-6789"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Product Categories *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {productCategories.map(category => (
                <label key={category} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.products.includes(category)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFormData({...formData, products: [...formData.products, category]});
                      } else {
                        setFormData({...formData, products: formData.products.filter(p => p !== category)});
                      }
                    }}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-900">{category}</span>
                </label>
              ))}
            </div>
            {errors.products && (
              <p className="mt-1 text-sm text-red-600">{errors.products}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
              placeholder="Additional notes about this partnership..."
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setShowAddModal(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Adding...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>Add Partnership</span>
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>

      {/* Partnership Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title="Partnership Details"
        size="xl"
      >
        {selectedPartnership && (
          <div className="space-y-8 p-6 bg-gray-50 rounded-lg max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">Creator Information</h4>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm font-medium text-gray-700">Partnership ID:</span>
                    <p className="text-base text-gray-900 mt-1">{selectedPartnership.id}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">Creator:</span>
                    <p className="text-base text-gray-900 mt-1">{selectedPartnership.creatorName} ({selectedPartnership.creatorId})</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">Platform:</span>
                    <p className="text-base text-gray-900 mt-1">{selectedPartnership.platform}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">Partnership Type:</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ml-2 ${getPartnershipTypeColor(selectedPartnership.partnershipType)}`}>{selectedPartnership.partnershipType}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">Performance Metrics</h4>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm font-medium text-gray-700">Status:</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ml-2 ${getStatusColor(selectedPartnership.status)}`}>{selectedPartnership.status}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">Total Revenue:</span>
                    <p className="text-base text-gray-900 mt-1">{selectedPartnership.totalRevenue}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">Campaigns:</span>
                    <p className="text-base text-gray-900 mt-1">{selectedPartnership.campaigns} campaigns</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">Engagement Rate:</span>
                    <p className="text-base text-gray-900 mt-1">{selectedPartnership.engagementRate}</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">Contact & Period</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <span className="text-sm font-medium text-gray-700">Partnership Period:</span>
                  <p className="text-base text-gray-900 mt-1">{new Date(selectedPartnership.startDate).toLocaleDateString()} - {new Date(selectedPartnership.endDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">Contact Information:</span>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-base text-gray-900">{selectedPartnership.contactEmail}</span>
                    </div>
                    {selectedPartnership.contactPhone && (
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-base text-gray-900">{selectedPartnership.contactPhone}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">Product Categories</h4>
              <div className="flex flex-wrap gap-2">
                {selectedPartnership.products.map(product => (
                  <span key={product} className="px-3 py-1 bg-gray-100 text-gray-900 text-sm rounded-full">
                    {product}
                  </span>
                ))}
              </div>
            </div>
            {selectedPartnership.notes && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">Notes</h4>
                <p className="text-base text-gray-900 bg-white p-4 rounded-lg shadow-sm">
                  {selectedPartnership.notes}
                </p>
              </div>
            )}
            <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200 mt-4">
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>Send Message</span>
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Edit className="w-4 h-4" />
                <span>Edit Partnership</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
} 