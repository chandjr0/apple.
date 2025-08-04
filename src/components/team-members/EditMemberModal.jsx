import Modal from "../ui/Modal";
import { Form, Input, Button, Row, Col, Typography, Switch } from "antd";
import { CheckCircle } from "lucide-react";

const { Title, Text } = Typography;

export default function EditMemberModal({
  isOpen,
  onClose,
  onSubmit,
  success,
  error,
  form,
  loading = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={success ? "Success" : "Edit Team Member"}
      size="lg"
    >
      {success ? (
        <div className="text-center py-8">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <Title level={3} className="mb-2">
            Team Member Updated Successfully!
          </Title>
          <Text type="secondary" className="text-base">
            The team member has been updated successfully.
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
            size="large"
            className="space-y-6"
          >
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label={
                    <span className="text-gray-700 font-medium">
                      First Name <span className="text-red-500">*</span>
                    </span>
                  }
                  name="firstName"
                  rules={[
                    { required: true, message: "Please enter first name" },
                    {
                      max: 50,
                      message: "First name cannot exceed 50 characters",
                    },
                  ]}
                >
                  <Input placeholder="Enter first name" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label={
                    <span className="text-gray-700 font-medium">
                      Last Name <span className="text-red-500">*</span>
                    </span>
                  }
                  name="lastName"
                  rules={[
                    { required: true, message: "Please enter last name" },
                    {
                      max: 50,
                      message: "Last name cannot exceed 50 characters",
                    },
                  ]}
                >
                  <Input placeholder="Enter last name" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label={
                <span className="text-gray-700 font-medium">
                  Email <span className="text-red-500">*</span>
                </span>
              }
              name="email"
              rules={[
                { required: true, message: "Please enter email address" },
                {
                  type: "email",
                  message: "Please enter a valid email address",
                },
              ]}
            >
              <Input placeholder="Enter email address" />
            </Form.Item>

            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label={
                    <span className="text-gray-700 font-medium">Phone</span>
                  }
                  name="phone"
                  rules={[
                    {
                      pattern: /^[\+]?[1-9][\d]{0,15}$/,
                      message: "Please enter a valid phone number",
                    },
                  ]}
                >
                  <Input placeholder="Enter phone number" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label={
                    <span className="text-gray-700 font-medium">Location</span>
                  }
                  name="location"
                  rules={[
                    {
                      max: 100,
                      message: "Location cannot exceed 100 characters",
                    },
                  ]}
                >
                  <Input placeholder="Enter location" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label={<span className="text-gray-700 font-medium">Status</span>}
              name="isActive"
              valuePropName="checked"
            >
              <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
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
                {loading ? "Updating..." : "Update Member"}
              </Button>
            </div>
          </Form>
        </div>
      )}
    </Modal>
  );
}
