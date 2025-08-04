import { Card, Button, Space, Tag } from "antd";
import { Edit, Trash2 } from "lucide-react";

export default function TeamMembersTable({
  members = [],
  onEdit,
  onDelete,
  userRole,
}) {
  // Ensure members is always an array
  const membersArray = Array.isArray(members) ? members : [];

  // Check if user can perform actions (only owners)
  const canPerformActions = userRole === "owner";

  return (
    <Card title="Team Members List" className="shadow-sm">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Phone
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Location
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                Joined
              </th>
              {canPerformActions && (
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {membersArray.length === 0 ? (
              <tr>
                <td
                  colSpan={canPerformActions ? "7" : "6"}
                  className="px-6 py-8 text-center text-gray-500"
                >
                  No team members found.{" "}
                  {canPerformActions
                    ? "Add your first team member to get started."
                    : ""}
                </td>
              </tr>
            ) : (
              membersArray.map((member) => (
                <tr key={member._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {member.firstName} {member.lastName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {member.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {member.phone || "N/A"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {member.location || "N/A"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Tag
                      color={member.isActive ? "green" : "red"}
                      className="font-medium"
                    >
                      {member.isActive ? "Active" : "Inactive"}
                    </Tag>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                    {new Date(member.createdAt).toLocaleDateString()}
                  </td>
                  {canPerformActions && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Space>
                        <Button
                          type="link"
                          icon={<Edit className="w-4 h-4" />}
                          onClick={() => onEdit(member)}
                        />
                        <Button
                          type="link"
                          danger
                          icon={<Trash2 className="w-4 h-4" />}
                          onClick={() => onDelete(member._id)}
                        />
                      </Space>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {membersArray.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No team members found.{" "}
            {canPerformActions
              ? "Add your first team member to get started."
              : ""}
          </div>
        ) : (
          membersArray.map((member) => (
            <div
              key={member._id}
              className="bg-white border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {member.firstName} {member.lastName}
                  </h3>
                  <p className="text-sm text-gray-600">{member.email}</p>
                </div>
                {canPerformActions && (
                  <div className="flex space-x-2 ml-4">
                    <Button
                      type="link"
                      icon={<Edit className="w-4 h-4" />}
                      onClick={() => onEdit(member)}
                      size="small"
                    />
                    <Button
                      type="link"
                      danger
                      icon={<Trash2 className="w-4 h-4" />}
                      onClick={() => onDelete(member._id)}
                      size="small"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Phone:</span>
                  <span className="text-gray-900">{member.phone || "N/A"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Location:</span>
                  <span className="text-gray-900">
                    {member.location || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Joined:</span>
                  <span className="text-gray-900">
                    {new Date(member.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Status:</span>
                  <Tag
                    color={member.isActive ? "green" : "red"}
                    className="font-medium"
                  >
                    {member.isActive ? "Active" : "Inactive"}
                  </Tag>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
