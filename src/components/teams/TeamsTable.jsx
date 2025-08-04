import { Card, Button, Space } from "antd";
import { Edit, Trash2 } from "lucide-react";

export default function TeamsTable({ teams = [], onEdit, onDelete }) {
  // Ensure teams is always an array
  const teamsArray = Array.isArray(teams) ? teams : [];

  return (
    <Card title="Team List" className="shadow-sm">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Team Name
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Lead
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Members
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {teamsArray.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-6 py-8 text-center text-gray-500">
                  No teams found. Create your first team to get started.
                </td>
              </tr>
            ) : (
              teamsArray.map((team) => (
                <tr key={team._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {team.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {team.lead
                      ? `${team.lead.firstName} ${team.lead.lastName}`
                      : "N/A"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {team.members
                      .map((m) => `${m.firstName} ${m.lastName}`)
                      .join(", ")}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {new Date(team.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${
                        team.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : team.status === "Pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {team.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900 max-w-xs truncate">
                    {team.description || "No description"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <Space>
                      <Button
                        type="link"
                        icon={<Edit className="w-4 h-4" />}
                        onClick={() => onEdit(team)}
                      />
                      <Button
                        type="link"
                        danger
                        icon={<Trash2 className="w-4 h-4" />}
                        onClick={() => onDelete(team._id)}
                      />
                    </Space>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {teamsArray.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No teams found. Create your first team to get started.
          </div>
        ) : (
          teamsArray.map((team) => (
            <div
              key={team._id}
              className="bg-white border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {team.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {team.description || "No description"}
                  </p>
                </div>
                <div className="flex space-x-2 ml-4">
                  <Button
                    type="link"
                    icon={<Edit className="w-4 h-4" />}
                    onClick={() => onEdit(team)}
                    size="small"
                  />
                  <Button
                    type="link"
                    danger
                    icon={<Trash2 className="w-4 h-4" />}
                    onClick={() => onDelete(team._id)}
                    size="small"
                  />
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Lead:</span>
                  <span className="text-gray-900">
                    {team.lead
                      ? `${team.lead.firstName} ${team.lead.lastName}`
                      : "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Members:</span>
                  <span className="text-gray-900">
                    {team.members.length} member
                    {team.members.length !== 1 ? "s" : ""}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Created:</span>
                  <span className="text-gray-900">
                    {new Date(team.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Status:</span>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      team.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : team.status === "Pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {team.status}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
