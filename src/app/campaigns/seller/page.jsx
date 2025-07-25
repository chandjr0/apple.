"use client";
import { Store, Plus, Search, SlidersHorizontal, CheckCircle } from "lucide-react";
import { useState } from "react";
import Modal from "@/components/ui/Modal";

export default function SellerCampaignsPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createForm, setCreateForm] = useState({
    name: "",
    description: "",
    start: "",
    end: ""
  });
  const [createErrors, setCreateErrors] = useState({});
  const [createSuccess, setCreateSuccess] = useState(false);
  const [campaigns, setCampaigns] = useState([]);

  const handleCreateInput = (field, value) => {
    setCreateForm(prev => ({ ...prev, [field]: value }));
    if (createErrors[field]) {
      setCreateErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const validateCreateForm = () => {
    const errors = {};
    if (!createForm.name.trim()) errors.name = "Campaign name is required";
    if (!createForm.description.trim()) errors.description = "Description is required";
    if (!createForm.start) errors.start = "Start date is required";
    if (!createForm.end) errors.end = "End date is required";
    setCreateErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (validateCreateForm()) {
      setCampaigns([{ ...createForm, id: Date.now().toString() }, ...campaigns]);
      setCreateSuccess(true);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Seller Campaigns</h1>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center shadow-sm">
        <Store className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Seller Campaign Management</h3>
        <p className="text-gray-600 mb-6">Manage campaigns from seller perspective.</p>
        <div className="flex items-center justify-center space-x-4 mb-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2" onClick={() => setShowCreateModal(true)}>
            <Plus className="w-4 h-4" />
            <span>Create Seller Campaign</span>
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center space-x-2 text-gray-500 cursor-not-allowed" aria-disabled="true" tabIndex="-1">
            <Search className="w-4 h-4 text-gray-500" />
            <span>Search Campaigns</span>
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center space-x-2 text-gray-500 cursor-not-allowed" aria-disabled="true" tabIndex="-1">
            <SlidersHorizontal className="w-4 h-4 text-gray-500" />
            <span>Filters</span>
          </button>
        </div>
        <Modal isOpen={showCreateModal} onClose={() => { setShowCreateModal(false); setCreateSuccess(false); }} title={createSuccess ? "Success" : "Create Seller Campaign"} size="md">
          {createSuccess ? (
            <div className="text-center">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">Campaign Created!</h2>
              <p className="text-gray-600 mb-4">This is a frontend-only demo. No campaign was actually created in the backend.</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700" onClick={() => { setShowCreateModal(false); setCreateSuccess(false); }}>
                Close
              </button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleCreateSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Name *</label>
                <input type="text" value={createForm.name} onChange={e => handleCreateInput("name", e.target.value)} className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${createErrors.name ? "border-red-300" : "border-gray-300"}`} placeholder="Enter campaign name" />
                {createErrors.name && <p className="text-sm text-red-600 mt-1">{createErrors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea value={createForm.description} onChange={e => handleCreateInput("description", e.target.value)} rows={3} className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${createErrors.description ? "border-red-300" : "border-gray-300"}`} placeholder="Describe your campaign" />
                {createErrors.description && <p className="text-sm text-red-600 mt-1">{createErrors.description}</p>}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
                  <input type="date" value={createForm.start} onChange={e => handleCreateInput("start", e.target.value)} className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${createErrors.start ? "border-red-300" : "border-gray-300"}`} />
                  {createErrors.start && <p className="text-sm text-red-600 mt-1">{createErrors.start}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date *</label>
                  <input type="date" value={createForm.end} onChange={e => handleCreateInput("end", e.target.value)} className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${createErrors.end ? "border-red-300" : "border-gray-300"}`} />
                  {createErrors.end && <p className="text-sm text-red-600 mt-1">{createErrors.end}</p>}
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-2">
                <button type="button" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Create
                </button>
              </div>
            </form>
          )}
        </Modal>
      </div>
      {campaigns.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Created Seller Campaigns (Frontend Only)</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {campaigns.map(c => (
              <div key={c.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="font-medium text-gray-900 text-lg mb-1">{c.name}</div>
                <div className="text-gray-600 mb-2">{c.description}</div>
                <div className="text-sm text-gray-500">{c.start} - {c.end}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
} 