"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Users, CheckCircle, Clock, Plus } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { Fragment } from "react";

const sampleMembers = [
  { name: "Abdul M", email: "abdul@appledotstudio.com" },
  { name: "Sarah Chen", email: "sarah@appledotstudio.com" },
  { name: "Mike Rodriguez", email: "mike@appledotstudio.com" },
];

const initialTeams = [
  { name: "Growth Team", members: [sampleMembers[0], sampleMembers[1]], lead: sampleMembers[0], created: "2024-01-10", status: "Active", description: "Focuses on platform growth." },
  { name: "Support Team", members: [sampleMembers[2]], lead: sampleMembers[2], created: "2024-03-05", status: "Active", description: "Handles user support." },
];

export default function TeamsPage() {
  const [teams, setTeams] = useState(initialTeams);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [teamDesc, setTeamDesc] = useState("");
  const [teamLead, setTeamLead] = useState("");
  const [teamMembers, setTeamMembers] = useState([]);
  const [teamStatus, setTeamStatus] = useState("Active");
  const [createError, setCreateError] = useState("");
  const [createSuccess, setCreateSuccess] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [addMemberError, setAddMemberError] = useState("");
  const [members, setMembers] = useState(sampleMembers);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!teamName.trim()) {
      setCreateError("Team name is required.");
      return;
    }
    if (!teamLead) {
      setCreateError("Team lead is required.");
      return;
    }
    if (teamMembers.length === 0) {
      setCreateError("At least one team member is required.");
      return;
    }
    if (!teamStatus) {
      setCreateError("Status is required.");
      return;
    }
    const leadObj = sampleMembers.find(m => m.email === teamLead);
    const memberObjs = sampleMembers.filter(m => teamMembers.includes(m.email));
    setTeams([
      {
        name: teamName,
        members: memberObjs,
        lead: leadObj,
        created: new Date().toISOString().slice(0, 10),
        status: teamStatus,
        description: teamDesc,
      },
      ...teams,
    ]);
    setCreateSuccess(true);
  };

  const handleAddMember = () => {
    if (!newMemberName.trim() || !newMemberEmail.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) {
      setAddMemberError("Valid name and email required.");
      return;
    }
    setMembers([{ name: newMemberName, email: newMemberEmail }, ...members]);
    setAddMemberError("");
    setNewMemberName("");
    setNewMemberEmail("");
    setShowAddMember(false);
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Teams</h1>
          <p className="text-gray-600 mt-2">Create and manage teams for your admin panel. Assign members and track team activity.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2" onClick={() => setShowCreateModal(true)}>
          <Plus className="w-5 h-5" />
          <span>Create Team</span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderColor: "#2563eb" }}
            className="bg-white p-4 rounded-lg border border-gray-200 transition-all cursor-pointer flex items-center justify-between"
          >
            {i === 0 && (<><div><p className="text-sm text-gray-500">Total Teams</p><p className="text-2xl font-semibold text-gray-900">{teams.length}</p></div><Users className="w-8 h-8 text-blue-600" /></>)}
            {i === 1 && (<><div><p className="text-sm text-gray-500">Members</p><p className="text-2xl font-semibold text-gray-900">{teams.reduce((sum, t) => sum + t.members.length, 0)}</p></div><CheckCircle className="w-8 h-8 text-green-600" /></>)}
            {i === 2 && (<><div><p className="text-sm text-gray-500">Active Teams</p><p className="text-2xl font-semibold text-gray-900">{teams.filter(t => t.status === "Active").length}</p></div><Clock className="w-8 h-8 text-orange-600" /></>)}
          </motion.div>
        ))}
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Team List</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Team Name</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Lead</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Members</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Created</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Description</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {teams.map((t) => (
                <tr key={t.name}>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{t.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{t.lead?.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{t.members.map(m => m.name).join(", ")}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{t.created}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{t.status}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{t.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Modal isOpen={showCreateModal} onClose={() => { setShowCreateModal(false); setCreateSuccess(false); setCreateError(""); setTeamName(""); setTeamDesc(""); setTeamLead(""); setTeamMembers([]); setTeamStatus("Active"); }} title={createSuccess ? "Success" : "Create Team"} size="sm">
        {createSuccess ? (
          <div className="text-center">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Team Created!</h2>
            <p className="text-gray-600 mb-4">The team has been created successfully.</p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700" onClick={() => { setShowCreateModal(false); setCreateSuccess(false); setCreateError(""); setTeamName(""); setTeamDesc(""); setTeamLead(""); setTeamMembers([]); setTeamStatus("Active"); }}>
              Close
            </button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleCreate}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Team Name *</label>
              <input type="text" value={teamName} onChange={e => setTeamName(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-gray-900 border-gray-300" placeholder="Enter team name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Team Lead *</label>
              <select value={teamLead} onChange={e => setTeamLead(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-gray-900 border-gray-300">
                <option value="">Select team lead</option>
                {sampleMembers.map(m => <option key={m.email} value={m.email}>{m.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Members *</label>
              <div className="border rounded-lg px-3 py-2 bg-white">
                {members.map(m => (
                  <label key={m.email} className="flex items-center space-x-2 py-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={teamMembers.includes(m.email)}
                      onChange={e => {
                        if (e.target.checked) setTeamMembers([...teamMembers, m.email]);
                        else setTeamMembers(teamMembers.filter(email => email !== m.email));
                      }}
                    />
                    <span className="text-gray-900">{m.name} <span className="text-xs text-gray-500">({m.email})</span></span>
                  </label>
                ))}
                <button type="button" className="mt-2 text-blue-600 hover:underline text-sm" onClick={() => setShowAddMember(true)}>
                  + Add New Member
                </button>
                {showAddMember && (
                  <div className="mt-2 space-y-2">
                    <input type="text" value={newMemberName} onChange={e => setNewMemberName(e.target.value)} className="w-full px-2 py-1 border rounded text-gray-900 border-gray-300" placeholder="Name" />
                    <input type="email" value={newMemberEmail} onChange={e => setNewMemberEmail(e.target.value)} className="w-full px-2 py-1 border rounded text-gray-900 border-gray-300" placeholder="Email" />
                    {addMemberError && <p className="text-xs text-red-600">{addMemberError}</p>}
                    <div className="flex space-x-2">
                      <button type="button" className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm" onClick={handleAddMember}>Add</button>
                      <button type="button" className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm" onClick={() => { setShowAddMember(false); setAddMemberError(""); }}>Cancel</button>
                    </div>
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">Check to select members. Use '+ Add New Member' to add more.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status *</label>
              <select value={teamStatus} onChange={e => setTeamStatus(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-gray-900 border-gray-300">
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea value={teamDesc} onChange={e => setTeamDesc(e.target.value)} rows={2} className="w-full px-3 py-2 border rounded-lg text-gray-900 border-gray-300" placeholder="Describe the team's purpose" />
            </div>
            {createError && <p className="text-sm text-red-600 mt-1">{createError}</p>}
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
  );
} 