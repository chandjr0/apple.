"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  FileText, 
  Plus, 
  Search, 
  SlidersHorizontal,
  Calendar,
  DollarSign,
  Users,
  CheckCircle,
  AlertCircle,
  X,
  Edit,
  Trash2,
  Eye,
  Download
} from "lucide-react";
import Modal from "@/components/ui/Modal";

// Sample agreements data
const sampleAgreements = [
  {
    id: "AGR001",
    creatorName: "Sarah Chen",
    creatorId: "CR001",
    agreementType: "Revenue Share",
    commissionRate: "15%",
    startDate: "2024-01-15",
    endDate: "2024-12-31",
    status: "Active",
    totalRevenue: "RM 45,250",
    creatorEarnings: "RM 6,787.50",
    products: ["Electronics", "Fashion", "Beauty"],
    notes: "Exclusive partnership for tech products"
  },
  {
    id: "AGR002",
    creatorName: "Mike Rodriguez",
    creatorId: "CR002",
    agreementType: "Fixed Fee",
    commissionRate: "RM 2,000/month",
    startDate: "2024-02-01",
    endDate: "2024-07-31",
    status: "Active",
    totalRevenue: "RM 32,100",
    creatorEarnings: "RM 12,000",
    products: ["Home & Garden", "Sports"],
    notes: "Seasonal campaign focus"
  },
  {
    id: "AGR003",
    creatorName: "Emma Wilson",
    creatorId: "CR003",
    agreementType: "Revenue Share",
    commissionRate: "12%",
    startDate: "2024-03-01",
    endDate: "2024-08-31",
    status: "Pending",
    totalRevenue: "RM 0",
    creatorEarnings: "RM 0",
    products: ["Fashion", "Accessories"],
    notes: "New creator onboarding"
  }
];

const agreementTypes = [
  "Revenue Share",
  "Fixed Fee",
  "Performance Based",
  "Hybrid"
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

export default function AgreementsPage() {
  const [agreements, setAgreements] = useState(sampleAgreements);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedAgreement, setSelectedAgreement] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [showFilters, setShowFilters] = useState(false);

  const [formData, setFormData] = useState({
    creatorName: "",
    creatorId: "",
    agreementType: "Revenue Share",
    commissionRate: "",
    startDate: "",
    endDate: "",
    products: [],
    notes: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateAgreement = () => {
    setShowCreateModal(true);
    setFormData({
      creatorName: "",
      creatorId: "",
      agreementType: "Revenue Share",
      commissionRate: "",
      startDate: "",
      endDate: "",
      products: [],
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
    
    if (!formData.commissionRate.trim()) {
      newErrors.commissionRate = "Commission rate is required";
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
    
    const newAgreement = {
      id: `AGR${String(agreements.length + 1).padStart(3, '0')}`,
      ...formData,
      status: "Pending",
      totalRevenue: "RM 0",
      creatorEarnings: "RM 0"
    };
    
    setAgreements([newAgreement, ...agreements]);
    setShowCreateModal(false);
    setIsSubmitting(false);
  };

  const handleViewDetails = (agreement) => {
    setSelectedAgreement(agreement);
    setShowDetailsModal(true);
  };

  const handleDeleteAgreement = (agreementId) => {
    setAgreements(agreements.filter(agreement => agreement.id !== agreementId));
  };

  const filteredAgreements = agreements.filter(agreement => {
    const matchesSearch = agreement.creatorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agreement.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All Status" || agreement.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Expired":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Fee Agreements</h1>
      </div>
      
      {agreements.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Fee Agreement Management</h3>
          <p className="text-gray-500 mb-6">Manage fee agreements with creators.</p>
          
          <div className="flex items-center justify-center space-x-4">
            <button 
              onClick={handleCreateAgreement}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create Agreement</span>
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
              <Search className="w-4 h-4" />
              <span>Search Agreements</span>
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
                  onClick={handleCreateAgreement}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Agreement</span>
                </button>
                
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search agreements..."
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

          {/* Agreements Table */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Agreement ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Creator
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Commission
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Period
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Revenue
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredAgreements.map((agreement) => (
                    <tr key={agreement.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {agreement.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{agreement.creatorName}</div>
                          <div className="text-sm text-gray-500">{agreement.creatorId}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {agreement.agreementType}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {agreement.commissionRate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div>
                          <div>{new Date(agreement.startDate).toLocaleDateString()}</div>
                          <div>to {new Date(agreement.endDate).toLocaleDateString()}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(agreement.status)}`}>
                          {agreement.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div>
                          <div className="font-medium">{agreement.totalRevenue}</div>
                          <div className="text-gray-500">{agreement.creatorEarnings}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleViewDetails(agreement)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="text-gray-600 hover:text-gray-900">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteAgreement(agreement.id)}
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

      {/* Create Agreement Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Agreement"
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
                Agreement Type *
              </label>
              <select
                value={formData.agreementType}
                onChange={(e) => setFormData({...formData, agreementType: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
              >
                {agreementTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Commission Rate *
              </label>
              <input
                type="text"
                value={formData.commissionRate}
                onChange={(e) => setFormData({...formData, commissionRate: e.target.value})}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 ${
                  errors.commissionRate ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., 15% or RM 2,000/month"
              />
              {errors.commissionRate && (
                <p className="mt-1 text-sm text-red-600">{errors.commissionRate}</p>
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
              placeholder="Additional notes about this agreement..."
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setShowCreateModal(false)}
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
                  <span>Creating...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>Create Agreement</span>
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>

      {/* Agreement Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title="Agreement Details"
        size="xl"
      >
        {selectedAgreement && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h4>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500">Agreement ID:</span>
                    <p className="text-sm text-gray-900">{selectedAgreement.id}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Creator:</span>
                    <p className="text-sm text-gray-900">{selectedAgreement.creatorName} ({selectedAgreement.creatorId})</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Type:</span>
                    <p className="text-sm text-gray-900">{selectedAgreement.agreementType}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Commission:</span>
                    <p className="text-sm text-gray-900">{selectedAgreement.commissionRate}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Performance</h4>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500">Status:</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ml-2 ${getStatusColor(selectedAgreement.status)}`}>
                      {selectedAgreement.status}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Total Revenue:</span>
                    <p className="text-sm text-gray-900">{selectedAgreement.totalRevenue}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Creator Earnings:</span>
                    <p className="text-sm text-gray-900">{selectedAgreement.creatorEarnings}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Period & Products</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="text-sm font-medium text-gray-500">Agreement Period:</span>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedAgreement.startDate).toLocaleDateString()} - {new Date(selectedAgreement.endDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Product Categories:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedAgreement.products.map(product => (
                      <span key={product} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {product}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {selectedAgreement.notes && (
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Notes</h4>
                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                  {selectedAgreement.notes}
                </p>
              </div>
            )}

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export PDF</span>
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Edit className="w-4 h-4" />
                <span>Edit Agreement</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
} 