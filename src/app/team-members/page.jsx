"use client";
import { useState, useEffect } from "react";
import { Button, Space, Form } from "antd";
import { Plus, UserPlus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useMessageApi } from "@/context/MessageContext";
import { apiPatterns } from "@/utils/apiUtils";
import {
  TeamMembersStats,
  TeamMembersTable,
  EditMemberModal,
  DeleteConfirmationModal,
} from "@/components/team-members";
import { CreateMemberModal } from "@/components/teams";

export default function TeamMembersPage() {
  // State management
  const [members, setMembers] = useState([]);
  const [stats, setStats] = useState({
    totalMembers: 0,
    activeMembers: 0,
    inactiveMembers: 0,
  });
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [deletingMember, setDeletingMember] = useState(null);

  // Form instances
  const [createMemberForm] = Form.useForm();
  const [editMemberForm] = Form.useForm();

  // Success/Error states
  const [createError, setCreateError] = useState("");
  const [createSuccess, setCreateSuccess] = useState(false);
  const [editError, setEditError] = useState("");
  const [editSuccess, setEditSuccess] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Hooks
  const { user, token } = useAuth();
  const message = useMessageApi();

  // CSS override for form fields
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      .ant-input, .ant-input-password, .ant-select-selector, .ant-select-selection-search-input {
        background-color: white !important;
        color: black !important;
        border-color: #d9d9d9 !important;
      }
      .ant-input::placeholder, .ant-input-password::placeholder {
        color: #bfbfbf !important;
      }
      .ant-select-selection-placeholder {
        color: #bfbfbf !important;
      }
      .ant-select-selection-item {
        color: black !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Load data on component mount
  useEffect(() => {
    if (token) {
      loadMembers();
      loadStats();
    }
  }, [token]);

  // Data loading functions
  const loadMembers = async () => {
    try {
      const result = await apiPatterns.authGet(
        "/api/users/team-members",
        message,
        token
      );
      if (result.success) {
        setMembers(result.data || []);
      } else {
        setMembers([]);
      }
    } catch (error) {
      setMembers([]);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const result = await apiPatterns.authGet(
        "/api/users/team-members/stats",
        message,
        token
      );
      if (result.success) {
        setStats(
          result.data || {
            totalMembers: 0,
            activeMembers: 0,
            inactiveMembers: 0,
          }
        );
      } else {
        setStats({ totalMembers: 0, activeMembers: 0, inactiveMembers: 0 });
      }
    } catch (error) {
      setStats({ totalMembers: 0, activeMembers: 0, inactiveMembers: 0 });
    }
  };

  // Form reset function
  const resetForms = () => {
    createMemberForm.resetFields();
    editMemberForm.resetFields();
    setCreateError("");
    setEditError("");
    setCreateLoading(false);
    setEditLoading(false);
  };

  // Event handlers
  const handleCreateMember = async (values) => {
    setCreateError("");
    setCreateLoading(true);

    try {
      const result = await apiPatterns.authPost(
        "/api/users/team-members",
        {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          password: values.password,
          phone: values.phone,
          location: values.location,
        },
        message,
        token,
        {
          showSuccess: true,
          successMessage: "Team member created successfully!",
          onSuccess: () => {
            setCreateSuccess(true);
            loadMembers();
            loadStats();
          },
        }
      );

      if (result.success) {
        resetForms();
      } else {
        // Error message is already shown by apiPatterns
        setCreateError(result.message || "Failed to create team member");
      }
    } catch (error) {
      setCreateError("Network error. Please try again.");
    } finally {
      setCreateLoading(false);
    }
  };

  const handleEditMember = async (values) => {
    setEditError("");
    setEditLoading(true);

    try {
      const result = await apiPatterns.authPut(
        `/api/users/team-members/${editingMember._id}`,
        values,
        message,
        token,
        {
          showSuccess: true,
          successMessage: "Team member updated successfully!",
          onSuccess: () => {
            setEditSuccess(true);
            loadMembers();
            loadStats();
          },
        }
      );

      if (result.success) {
        resetForms();
      } else {
        // Error message is already shown by apiPatterns
        setEditError(result.message || "Failed to update team member");
      }
    } catch (error) {
      // Network error is already shown by apiPatterns
      setEditError("Network error. Please try again.");
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = (memberId) => {
    const member = members.find((m) => m._id === memberId);
    setDeletingMember(member);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!deletingMember) return;

    setDeleteLoading(true);
    try {
      const result = await apiPatterns.authDelete(
        `/api/users/team-members/${deletingMember._id}`,
        message,
        token,
        {
          showSuccess: true,
          successMessage: "Team member deleted successfully!",
          onSuccess: () => {
            loadMembers();
            loadStats();
            closeDeleteModal();
          },
        }
      );
    } catch (error) {
      // Handle error silently
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleEdit = (member) => {
    setEditingMember(member);
    editMemberForm.setFieldsValue({
      firstName: member.firstName,
      lastName: member.lastName,
      email: member.email,
      phone: member.phone || "",
      location: member.location || "",
      isActive: member.isActive,
    });
    setShowEditModal(true);
  };

  // Modal close handlers
  const closeEditModal = () => {
    setShowEditModal(false);
    setEditingMember(null);
    setEditSuccess(false);
    resetForms();
  };

  const closeCreateModal = () => {
    setShowCreateModal(false);
    setCreateSuccess(false);
    resetForms();
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setDeletingMember(null);
    setDeleteLoading(false);
  };

  // Loading state
  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading team members...</div>
        </div>
      </div>
    );
  }

  // Check if user is authenticated
  if (!token) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">
            Please log in to access team members.
          </div>
        </div>
      </div>
    );
  }

  // Check if user has appropriate role to view team members
  if (!user || !["owner", "creator", "seller", "team"].includes(user.role)) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="text-gray-500 mb-2">Access Denied</div>
            <div className="text-sm text-gray-400">
              You don't have permission to access team member management.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
            Team Members
          </h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            Manage your team members and create teams. Add, edit, and remove
            team members from your organization.
          </p>
        </div>
        {user?.role === "owner" && (
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <Button
              type="primary"
              icon={<UserPlus className="w-4 h-4" />}
              onClick={() => setShowCreateModal(true)}
              className="w-full sm:w-auto"
            >
              <span className="hidden sm:inline">Create Team Member</span>
              <span className="sm:hidden">Create</span>
            </Button>
          </div>
        )}
      </div>

      {/* Stats Component */}
      <TeamMembersStats stats={stats} />

      {/* Team Members Table Component */}
      <TeamMembersTable
        members={members}
        onEdit={user?.role === "owner" ? handleEdit : () => {}}
        onDelete={user?.role === "owner" ? handleDelete : () => {}}
        userRole={user?.role}
      />

      {/* Create Team Member Modal Component - Only for owners */}
      {user?.role === "owner" && (
        <CreateMemberModal
          isOpen={showCreateModal}
          onClose={closeCreateModal}
          onSubmit={handleCreateMember}
          success={createSuccess}
          error={createError}
          form={createMemberForm}
          loading={createLoading}
        />
      )}

      {/* Edit Member Modal Component - Only for owners */}
      {user?.role === "owner" && (
        <EditMemberModal
          isOpen={showEditModal}
          onClose={closeEditModal}
          onSubmit={handleEditMember}
          success={editSuccess}
          error={editError}
          form={editMemberForm}
          loading={editLoading}
        />
      )}

      {/* Delete Confirmation Modal Component - Only for owners */}
      {user?.role === "owner" && (
        <DeleteConfirmationModal
          isOpen={showDeleteModal}
          onClose={closeDeleteModal}
          onConfirm={confirmDelete}
          memberName={
            deletingMember
              ? `${deletingMember.firstName} ${deletingMember.lastName}`
              : ""
          }
          loading={deleteLoading}
        />
      )}
    </div>
  );
}
