"use client";
import { useState, useEffect } from "react";
import {
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  Switch,
  Button,
  Card,
  Row,
  Col,
  Divider,
  message,
} from "antd";
import { SaveOutlined, CloseOutlined, PlusOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { Option } = Select;
const { TextArea } = Input;
const { RangePicker } = DatePicker;

export default function CampaignForm({
  initialValues = null,
  onSubmit,
  onCancel,
  loading = false,
  title = "Campaign Form",
}) {
  const [form] = Form.useForm();
  const [publishState, setPublishState] = useState(false);

  useEffect(() => {
    if (initialValues) {
      // Convert dates to dayjs objects for Ant Design
      const formData = {
        ...initialValues,
        registrationPeriod:
          initialValues.registrationStart && initialValues.registrationEnd
            ? [
                dayjs(initialValues.registrationStart),
                dayjs(initialValues.registrationEnd),
              ]
            : null,
        campaignPeriod:
          initialValues.campaignStart && initialValues.campaignEnd
            ? [
                dayjs(initialValues.campaignStart),
                dayjs(initialValues.campaignEnd),
              ]
            : null,
        createdAt: initialValues.createdAt
          ? dayjs(initialValues.createdAt)
          : null,
      };
      form.setFieldsValue(formData);
      setPublishState(initialValues.publish || false);
    }
  }, [initialValues, form]);

  const handleSubmit = async (values) => {
    try {
      // Convert dayjs objects back to ISO strings
      const processedValues = {
        ...values,
        registrationStart: values.registrationPeriod?.[0]?.toISOString(),
        registrationEnd: values.registrationPeriod?.[1]?.toISOString(),
        campaignStart: values.campaignPeriod?.[0]?.toISOString(),
        campaignEnd: values.campaignPeriod?.[1]?.toISOString(),
        publish: publishState,
        createdAt: values.createdAt?.toISOString() || new Date().toISOString(),
      };

      // Remove the period arrays as they're processed
      delete processedValues.registrationPeriod;
      delete processedValues.campaignPeriod;

      await onSubmit(processedValues);
      message.success("Campaign saved successfully!");
    } catch (error) {
      message.error("Failed to save campaign. Please try again.");
      console.error("Form submission error:", error);
    }
  };

  const marketOptions = [
    { value: "MY", label: "Malaysia (MY)" },
    { value: "SG", label: "Singapore (SG)" },
    { value: "ID", label: "Indonesia (ID)" },
  ];

  const statusOptions = [
    { value: "Ready", label: "Ready" },
    { value: "Upcoming", label: "Upcoming" },
    { value: "Ongoing", label: "Ongoing" },
    { value: "Closed", label: "Closed" },
  ];

  const sellerRangeOptions = [
    { value: "All sellers", label: "All sellers" },
    { value: "Selected sellers", label: "Selected sellers" },
  ];

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      <Card
        title={title}
        className="shadow-lg w-full"
        bodyStyle={{ padding: "24px" }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            status: "Ready",
            market: "MY",
            sellerRange: "All sellers",
            commissionRequirement: 20,
          }}
          className="w-full"
        >
          {/* Basic Information */}
          <Divider orientation="left">Basic Information</Divider>
          <Row gutter={[24, 16]}>
            <Col xs={24} md={12}>
              <Form.Item
                name="name"
                label="Campaign Name"
                rules={[
                  { required: true, message: "Please enter campaign name" },
                ]}
              >
                <Input
                  placeholder="Enter campaign name"
                  className="w-full"
                  style={{
                    backgroundColor: "#ffffff",
                    borderColor: "#d9d9d9",
                  }}
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                name="status"
                label="Status"
                rules={[{ required: true, message: "Please select status" }]}
              >
                <Select
                  placeholder="Select status"
                  className="w-full"
                  style={{
                    backgroundColor: "#ffffff",
                  }}
                >
                  {statusOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={[24, 16]}>
            <Col xs={24} md={12}>
              <Form.Item
                name="market"
                label="Market"
                rules={[{ required: true, message: "Please select market" }]}
              >
                <Select
                  placeholder="Select market"
                  className="w-full"
                  style={{
                    backgroundColor: "#ffffff",
                  }}
                >
                  {marketOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                name="commissionRequirement"
                label="Commission Requirement (%)"
                rules={[
                  {
                    required: true,
                    message: "Please enter commission requirement",
                  },
                ]}
              >
                <InputNumber
                  min={1}
                  max={100}
                  placeholder="Enter commission percentage"
                  className="w-full"
                  style={{
                    backgroundColor: "#ffffff",
                    borderColor: "#d9d9d9",
                  }}
                />
              </Form.Item>
            </Col>
          </Row>

          {/* Date Ranges */}
          <Divider orientation="left">Campaign Periods</Divider>
          <Row gutter={[24, 16]}>
            <Col xs={24} md={12}>
              <Form.Item
                name="registrationPeriod"
                label="Registration Period"
                rules={[
                  {
                    required: true,
                    message: "Please select registration period",
                  },
                ]}
              >
                <RangePicker
                  className="w-full"
                  placeholder={["Start Date", "End Date"]}
                  style={{
                    backgroundColor: "#ffffff",
                    borderColor: "#d9d9d9",
                  }}
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                name="campaignPeriod"
                label="Campaign Period"
                rules={[
                  { required: true, message: "Please select campaign period" },
                ]}
              >
                <RangePicker
                  className="w-full"
                  placeholder={["Start Date", "End Date"]}
                  style={{
                    backgroundColor: "#ffffff",
                    borderColor: "#d9d9d9",
                  }}
                />
              </Form.Item>
            </Col>
          </Row>

          {/* Seller Settings */}
          <Divider orientation="left">Seller Settings</Divider>
          <Row gutter={[24, 16]}>
            <Col xs={24} md={12}>
              <Form.Item
                name="sellerRange"
                label="Seller Range"
                rules={[
                  { required: true, message: "Please select seller range" },
                ]}
              >
                <Select
                  placeholder="Select seller range"
                  className="w-full"
                  style={{
                    backgroundColor: "#ffffff",
                  }}
                >
                  {sellerRangeOptions.map((option) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Publish Campaign">
                <Switch
                  checked={publishState}
                  onChange={setPublishState}
                  checkedChildren="Published"
                  unCheckedChildren="Draft"
                />
              </Form.Item>
            </Col>
          </Row>

          {/* Description */}
          <Divider orientation="left">Description</Divider>
          <Form.Item
            name="description"
            label="Campaign Description"
            rules={[
              { required: true, message: "Please enter campaign description" },
            ]}
          >
            <TextArea
              rows={4}
              placeholder="Enter campaign description..."
              className="w-full"
              style={{
                backgroundColor: "#ffffff",
                borderColor: "#d9d9d9",
              }}
            />
          </Form.Item>

          {/* Form Actions */}
          <Divider />
          <Row gutter={16} justify="end">
            <Col>
              <Button
                icon={<CloseOutlined />}
                onClick={onCancel}
                size="large"
                style={{
                  backgroundColor: "#ffffff",
                  borderColor: "#d9d9d9",
                  color: "#595959",
                }}
              >
                Cancel
              </Button>
            </Col>
            <Col>
              <Button
                type="primary"
                icon={<SaveOutlined />}
                htmlType="submit"
                loading={loading}
                size="large"
                style={{
                  backgroundColor: "#1890ff",
                  borderColor: "#1890ff",
                }}
              >
                {initialValues ? "Update Campaign" : "Create Campaign"}
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
}
