"use client";
import { Package, Plus, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import Modal from "@/components/ui/Modal";

export default function ProductsPage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState({
    name: "",
    description: "",
    price: "",
    image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [addErrors, setAddErrors] = useState({});
  const [addSuccess, setAddSuccess] = useState(false);
  const [products, setProducts] = useState([]);
  const [fileName, setFileName] = useState("");

  const handleAddInput = (field, value) => {
    setAddForm(prev => ({ ...prev, [field]: value }));
    if (addErrors[field]) {
      setAddErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAddForm(prev => ({ ...prev, image: reader.result }));
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateAddForm = () => {
    const errors = {};
    if (!addForm.name.trim()) errors.name = "Product name is required";
    if (!addForm.description.trim()) errors.description = "Description is required";
    if (!addForm.price || isNaN(addForm.price)) errors.price = "Valid price is required";
    setAddErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (validateAddForm()) {
      setProducts([{ ...addForm, id: Date.now().toString() }, ...products]);
      setAddSuccess(true);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Products</h1>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center shadow-sm">
        <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Products Management</h3>
        <p className="text-gray-600 mb-6">Manage your product catalog and inventory.</p>
        <div className="flex items-center justify-center space-x-4 mb-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2" onClick={() => setShowAddModal(true)}>
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center space-x-2 text-gray-500 cursor-not-allowed" aria-disabled="true" tabIndex="-1">
            <Search className="w-4 h-4 text-gray-500" />
            <span>Search Products</span>
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center space-x-2 text-gray-500 cursor-not-allowed" aria-disabled="true" tabIndex="-1">
            <SlidersHorizontal className="w-4 h-4 text-gray-500" />
            <span>Filters</span>
          </button>
        </div>
        <Modal isOpen={showAddModal} onClose={() => { setShowAddModal(false); setAddSuccess(false); }} title={addSuccess ? "Success" : "Add Product"} size="md">
          {addSuccess ? (
            <div className="text-center">
              <Plus className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">Product Added!</h2>
              <p className="text-gray-600 mb-4">This is a frontend-only demo. No product was actually created in the backend.</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700" onClick={() => { setShowAddModal(false); setAddSuccess(false); }}>
                Close
              </button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleAddSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
                <input type="text" value={addForm.name} onChange={e => handleAddInput("name", e.target.value)} className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${addErrors.name ? "border-red-300" : "border-gray-300"}`} placeholder="Enter product name" />
                {addErrors.name && <p className="text-sm text-red-600 mt-1">{addErrors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea value={addForm.description} onChange={e => handleAddInput("description", e.target.value)} rows={3} className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${addErrors.description ? "border-red-300" : "border-gray-300"}`} placeholder="Describe your product" />
                {addErrors.description && <p className="text-sm text-red-600 mt-1">{addErrors.description}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price (MYR) *</label>
                <input type="number" value={addForm.price} onChange={e => handleAddInput("price", e.target.value)} className={`w-full px-3 py-2 border rounded-lg text-gray-900 ${addErrors.price ? "border-red-300" : "border-gray-300"}`} placeholder="Enter price" />
                {addErrors.price && <p className="text-sm text-red-600 mt-1">{addErrors.price}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                <label className="inline-block px-4 py-2 bg-gray-100 border border-gray-300 rounded cursor-pointer hover:bg-gray-200 text-gray-700 font-medium">
                  Choose File
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
                {fileName && (
                  <div className="mt-1 text-sm text-gray-700">{fileName}</div>
                )}
                {imagePreview && (
                  <img src={imagePreview} alt="Preview" className="mt-2 h-32 object-contain rounded border" />
                )}
              </div>
              <div className="flex justify-end space-x-2 pt-2">
                <button type="button" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Add
                </button>
              </div>
            </form>
          )}
        </Modal>
      </div>
      {products.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Added Products (Frontend Only)</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {products.map(p => (
              <div key={p.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                {p.image && <img src={p.image} alt={p.name} className="h-32 w-full object-contain rounded mb-2" />}
                <div className="font-medium text-gray-900 text-lg mb-1">{p.name}</div>
                <div className="text-gray-600 mb-2">{p.description}</div>
                <div className="text-sm text-gray-500">MYR {p.price}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
} 