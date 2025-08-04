import Modal from "../ui/Modal";
import { Form, Input, Select, Button, Row, Col, Typography } from "antd";
import { CheckCircle } from "lucide-react";

const { TextArea } = Input;
const { Title, Text } = Typography;
const { Option } = Select;

export default function CreateTeamModal({
  isOpen,
  onClose,
  onSubmit,
  users = [],
  success,
  error,
  form,
  loading = false,
}) {
  // Ensure users is always an array
  const usersArray = Array.isArray(users) ? users : [];
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={success ? "Success" : "Create Team"}
      size="lg"
    >
      {success ? (
        <div className="text-center py-8">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <Title level={3} className="mb-2">
            Team Created Successfully!
          </Title>
          <Text type="secondary" className="text-base">
            The team has been created and is now ready for use.
          </Text>
          <div className="mt-6">
            <Button type="primary" size="large" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      ) : (
        <div className="py-6">
          <Form
            form={form}
            layout="vertical"
            onFinish={onSubmit}
            initialValues={{
              status: "Active",
              members: [],
            }}
            size="large"
            className="space-y-6"
          >
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label={
                    <span className="text-gray-700 font-medium">
                      Team Name <span className="text-red-500">*</span>
                    </span>
                  }
                  name="name"
                  rules={[
                    { required: true, message: "Please enter team name" },
                    {
                      max: 100,
                      message: "Team name cannot exceed 100 characters",
                    },
                  ]}
                >
                  <Input placeholder="Enter team name" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label={
                    <span className="text-gray-700 font-medium">
                      Status <span className="text-red-500">*</span>
                    </span>
                  }
                  name="status"
                  rules={[{ required: true, message: "Please select status" }]}
                >
                  <Select placeholder="Select status">
                    <Option value="Active">Active</Option>
                    <Option value="Pending">Pending</Option>
                    <Option value="Inactive">Inactive</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label={
                <span className="text-gray-700 font-medium">
                  Team Lead <span className="text-red-500">*</span>
                </span>
              }
              name="lead"
              rules={[{ required: true, message: "Please select team lead" }]}
            >
              <Select
                placeholder={
                  usersArray.length === 0
                    ? "No users available"
                    : "Select team lead"
                }
                showSearch
                optionFilterProp="children"
                size="large"
                disabled={usersArray.length === 0}
              >
                {usersArray.length === 0 ? (
                  <Option value="" disabled>
                    No users available. Please create team members first.
                  </Option>
                ) : (
                  usersArray.map((user) => (
                    <Option key={user._id} value={user._id}>
                      {user.firstName} {user.lastName} ({user.email})
                    </Option>
                  ))
                )}
              </Select>
            </Form.Item>

            <Form.Item
              label={
                <span className="text-gray-700 font-medium">Team Members</span>
              }
              name="members"
            >
              <Select
                mode="multiple"
                placeholder={
                  usersArray.length === 0
                    ? "No users available"
                    : "Select team members"
                }
                showSearch
                optionFilterProp="children"
                maxTagCount={3}
                size="large"
                disabled={usersArray.length === 0}
              >
                {usersArray.length === 0 ? (
                  <Option value="" disabled>
                    No users available. Please create team members first.
                  </Option>
                ) : (
                  usersArray.map((user) => (
                    <Option key={user._id} value={user._id}>
                      {user.firstName} {user.lastName} ({user.email})
                    </Option>
                  ))
                )}
              </Select>
            </Form.Item>

            <Form.Item
              label={
                <span className="text-gray-700 font-medium">Description</span>
              }
              name="description"
              rules={[
                {
                  max: 500,
                  message: "Description cannot exceed 500 characters",
                },
              ]}
            >
              <TextArea
                rows={4}
                placeholder="Describe the team's purpose and responsibilities"
              />
            </Form.Item>

            {error && (
              <div className="mb-4">
                <Text type="danger">{error}</Text>
              </div>
            )}

            <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <Button size="large" onClick={onClose} disabled={loading}>
                Cancel
              </Button>
              <Button
                type="primary"
                size="large"
                htmlType="submit"
                loading={loading}
                disabled={loading}
              >
                {loading ? "Creating..." : "Create Team"}
              </Button>
            </div>
          </Form>
        </div>
      )}
    </Modal>
  );
}
