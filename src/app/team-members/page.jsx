"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Users, CheckCircle, Clock, UserPlus, Mail } from "lucide-react";
import Modal from "@/components/ui/Modal";

const initialMembers = [
  { name: "Abdul M", email: "abdul@appledotstudio.com", role: "Admin", status: "Active", joined: "2024-01-15" },
  { name: "Sarah Chen", email: "sarah@appledotstudio.com", role: "Editor", status: "Active", joined: "2024-03-20" },
  { name: "Mike Rodriguez", email: "mike@appledotstudio.com", role: "Viewer", status: "Pending", joined: "2024-06-10" },
];

export default function TeamMembersPage() {
  const [members, setMembers] = useState(initialMembers);
  const [showAddModal, setShowAddModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Viewer");
  const [inviteError, setInviteError] = useState("");
  const [inviteSuccess, setInviteSuccess] = useState(false);

  const handleInvite = (e) => {
    e.preventDefault();
    if (!inviteEmail.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) {
      setInviteError("Please enter a valid email address.");
      return;
    }
    setMembers([
      { name: inviteEmail.split("@")[0], email: inviteEmail, role: inviteRole, status: "Pending", joined: new Date().toISOString().slice(0, 10) },
      ...members,
    ]);
    setInviteSuccess(true);
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Team Members</h1>
          <p className="text-gray-600 mt-2">Manage your admin team, invite new members, and assign roles.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2" onClick={() => setShowAddModal(true)}>
          <UserPlus className="w-5 h-5" />
          <span>Add Team Member</span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
            className="bg-white p-4 rounded-lg border border-gray-200 transition-all cursor-pointer flex items-center justify-between"
          >
            {i === 0 && (<><div><p className="text-sm text-gray-500">Total Members</p><p className="text-2xl font-semibold text-gray-900">{members.length}</p></div><Users className="w-8 h-8 text-blue-600" /></>)}
            {i === 1 && (<><div><p className="text-sm text-gray-500">Active</p><p className="text-2xl font-semibold text-gray-900">{members.filter(m => m.status === "Active").length}</p></div><CheckCircle className="w-8 h-8 text-green-600" /></>)}
            {i === 2 && (<><div><p className="text-sm text-gray-500">Pending Invites</p><p className="text-2xl font-semibold text-gray-900">{members.filter(m => m.status === "Pending").length}</p></div><Clock className="w-8 h-8 text-orange-600" /></>)}
            {i === 3 && (<><div><p className="text-sm text-gray-500">Teams</p><p className="text-2xl font-semibold text-gray-900">2</p></div><Users className="w-8 h-8 text-purple-600" /></>)}
          </motion.div>
        ))}
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Team Member List</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Joined</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {members.map((m) => (
                <tr key={m.email}>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{m.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{m.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{m.role}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{m.status}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{m.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Modal isOpen={showAddModal} onClose={() => { setShowAddModal(false); setInviteSuccess(false); setInviteError(""); setInviteEmail(""); }} title={inviteSuccess ? "Success" : "Add Team Member"} size="sm">
        {inviteSuccess ? (
          <div className="text-center">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Invitation Sent!</h2>
            <p className="text-gray-600 mb-4">The team member has been invited by email.</p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700" onClick={() => { setShowAddModal(false); setInviteSuccess(false); setInviteError(""); setInviteEmail(""); }}>
              Close
            </button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleInvite}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input type="email" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-gray-900 border-gray-300" placeholder="Enter email address" />
              {inviteError && <p className="text-sm text-red-600 mt-1">{inviteError}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select value={inviteRole} onChange={e => setInviteRole(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-gray-900 border-gray-300">
                <option value="Admin">Admin</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </select>
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button type="button" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300" onClick={() => setShowAddModal(false)}>
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Invite
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
} 