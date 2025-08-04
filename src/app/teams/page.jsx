"use client";
import { useState, useEffect } from "react";
import { Button, Space, Form } from "antd";
import { Plus, UserPlus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useMessageApi } from "@/context/MessageContext";
import { apiPatterns } from "@/utils/apiUtils";
import {
  TeamsStats,
  TeamsTable,
  CreateTeamModal,
  EditTeamModal,
  CreateMemberModal,
  DeleteConfirmationModal,
} from "@/components/teams";

export default function TeamsPage() {
  // State management
  const [teams, setTeams] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalTeams: 0,
    activeTeams: 0,
    totalMembers: 0,
  });
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showCreateMemberModal, setShowCreateMemberModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [deletingTeam, setDeletingTeam] = useState(null);

  // Form instances
  const [createTeamForm] = Form.useForm();
  const [editTeamForm] = Form.useForm();
  const [createMemberForm] = Form.useForm();

  // Success/Error states
  const [createError, setCreateError] = useState("");
  const [createSuccess, setCreateSuccess] = useState(false);
  const [editError, setEditError] = useState("");
  const [editSuccess, setEditSuccess] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [createMemberError, setCreateMemberError] = useState("");
  const [createMemberSuccess, setCreateMemberSuccess] = useState(false);
  const [createMemberLoading, setCreateMemberLoading] = useState(false);
  const [createTeamLoading, setCreateTeamLoading] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);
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
      loadTeams();
      loadUsers();
      loadStats();
    }
  }, [token]);

  // Data loading functions
  const loadTeams = async () => {
    try {
      const result = await apiPatterns.authGet("/api/teams", message, token);
      if (result.success) {
        setTeams(result.data || []);
      } else {
        setTeams([]);
      }
    } catch (error) {
      setTeams([]);
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      setLoadingUsers(true);
      const result = await apiPatterns.authGet(
        "/api/teams/users",
        message,
        token
      );

      if (result.success) {
        setUsers(result.data || []);
      } else {
        setUsers([]);
      }
    } catch (error) {
      setUsers([]);
    } finally {
      setLoadingUsers(false);
    }
  };

  const loadStats = async () => {
    try {
      const result = await apiPatterns.authGet(
        "/api/teams/stats",
        message,
        token
      );
      if (result.success) {
        setStats(
          result.data || { totalTeams: 0, activeTeams: 0, totalMembers: 0 }
        );
      } else {
        setStats({ totalTeams: 0, activeTeams: 0, totalMembers: 0 });
      }
    } catch (error) {
      setStats({ totalTeams: 0, activeTeams: 0, totalMembers: 0 });
    }
  };

  // Form reset function
  const resetForms = () => {
    createTeamForm.resetFields();
    editTeamForm.resetFields();
    createMemberForm.resetFields();
    setCreateError("");
    setEditError("");
    setEditLoading(false);
    setCreateMemberError("");
    setCreateMemberLoading(false);
    setCreateTeamLoading(false);
  };

  // Event handlers
  const handleCreateTeam = async (values) => {
    setCreateError("");
    setCreateTeamLoading(true);

    try {
      const result = await apiPatterns.authPost(
        "/api/teams",
        {
          name: values.name,
          description: values.description,
          lead: values.lead,
          members: values.members || [],
          status: values.status,
        },
        message,
        token,
        {
          showSuccess: true,
          successMessage: "Team created successfully!",
          onSuccess: () => {
            setCreateSuccess(true);
            loadTeams();
            loadStats();
          },
        }
      );

      if (result.success) {
        resetForms();
      } else {
        // Error message is already shown by apiPatterns
        setCreateError(result.message || "Failed to create team");
      }
    } catch (error) {
      // Network error is already shown by apiPatterns
      setCreateError("Network error. Please try again.");
    } finally {
      setCreateTeamLoading(false);
    }
  };

  const handleEditTeam = async (values) => {
    setEditError("");
    setEditLoading(true);

    try {
      const result = await apiPatterns.authPut(
        `/api/teams/${editingTeam._id}`,
        {
          name: values.name,
          description: values.description,
          lead: values.lead,
          members: values.members || [],
          status: values.status,
        },
        message,
        token,
        {
          showSuccess: true,
          successMessage: "Team updated successfully!",
          onSuccess: () => {
            setEditSuccess(true);
            loadTeams();
            loadStats();
          },
        }
      );

      if (result.success) {
        resetForms();
      } else {
        // Error message is already shown by apiPatterns
        setEditError(result.message || "Failed to update team");
      }
    } catch (error) {
      setEditError("Network error. Please try again.");
    } finally {
      setEditLoading(false);
    }
  };

  const handleCreateMember = async (values) => {
    setCreateMemberError("");
    setCreateMemberLoading(true);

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
            setCreateMemberSuccess(true);
            loadUsers();
            loadStats();
          },
        }
      );

      if (result.success) {
        resetForms();
      } else {
        // Set error message from API response
        setCreateMemberError(result.message || "Failed to create team member");
      }
    } catch (error) {
      setCreateMemberError("Network error. Please try again.");
    } finally {
      setCreateMemberLoading(false);
    }
  };

  const handleDelete = (teamId) => {
    const team = teams.find((t) => t._id === teamId);
    setDeletingTeam(team);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!deletingTeam) return;

    setDeleteLoading(true);
    try {
      const result = await apiPatterns.authDelete(
        `/api/teams/${deletingTeam._id}`,
        message,
        token,
        {
          showSuccess: true,
          successMessage: "Team deleted successfully!",
          onSuccess: () => {
            loadTeams();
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

  const handleEdit = (team) => {
    setEditingTeam(team);
    editTeamForm.setFieldsValue({
      name: team.name,
      description: team.description || "",
      lead: team.lead?._id || null,
      members: team.members?.map((m) => m._id) || [],
      status: team.status,
    });
    setShowEditModal(true);
  };

  // Modal close handlers
  const closeEditModal = () => {
    setShowEditModal(false);
    setEditingTeam(null);
    setEditSuccess(false);
    resetForms();
  };

  const closeCreateModal = () => {
    setShowCreateModal(false);
    setCreateSuccess(false);
    resetForms();
  };

  const closeCreateMemberModal = () => {
    setShowCreateMemberModal(false);
    setCreateMemberSuccess(false);
    resetForms();
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setDeletingTeam(null);
    setDeleteLoading(false);
  };

  // Loading state
  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading teams...</div>
        </div>
      </div>
    );
  }

  // Check if user is authenticated
  if (!token) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Please log in to access teams.</div>
        </div>
      </div>
    );
  }

  // Check if user has owner role
  if (user?.role !== "owner") {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="text-gray-500 mb-2">Access Denied</div>
            <div className="text-sm text-gray-400">
              Only owners can access team management.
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
            Teams
          </h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            Create and manage teams for your admin panel. Assign members and
            track team activity.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Button
            type="primary"
            icon={<UserPlus className="w-4 h-4" />}
            onClick={() => setShowCreateMemberModal(true)}
            className="w-full sm:w-auto"
          >
            <span className="hidden sm:inline">Add Member</span>
            <span className="sm:hidden">Add</span>
          </Button>
          <Button
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            loading={loadingUsers}
            onClick={async () => {
              // Ensure users are loaded before opening modal
              if (users.length === 0) {
                await loadUsers();
              }
              setShowCreateModal(true);
            }}
            className="w-full sm:w-auto"
          >
            <span className="hidden sm:inline">Create Team</span>
            <span className="sm:hidden">Create</span>
          </Button>
        </div>
      </div>

      {/* Stats Component */}
      <TeamsStats stats={stats} />

      {/* Teams Table Component */}
      <TeamsTable teams={teams} onEdit={handleEdit} onDelete={handleDelete} />

      {/* Create Team Modal Component */}
      <CreateTeamModal
        isOpen={showCreateModal}
        onClose={closeCreateModal}
        onSubmit={handleCreateTeam}
        users={users}
        success={createSuccess}
        error={createError}
        form={createTeamForm}
        loading={createTeamLoading}
      />

      {/* Edit Team Modal Component */}
      <EditTeamModal
        isOpen={showEditModal}
        onClose={closeEditModal}
        onSubmit={handleEditTeam}
        users={users}
        success={editSuccess}
        error={editError}
        form={editTeamForm}
        loading={editLoading}
      />

      {/* Create Team Member Modal Component */}
      <CreateMemberModal
        isOpen={showCreateMemberModal}
        onClose={closeCreateMemberModal}
        onSubmit={handleCreateMember}
        success={createMemberSuccess}
        error={createMemberError}
        form={createMemberForm}
        loading={createMemberLoading}
      />

      {/* Delete Confirmation Modal Component */}
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        teamName={deletingTeam?.name || ""}
        loading={deleteLoading}
      />
    </div>
  );
}
