import Modal from "../ui/Modal";
import { Button, Typography } from "antd";
import { AlertTriangle } from "lucide-react";

const { Title, Text } = Typography;

export default function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  memberName,
  loading = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Team Member"
      size="md"
    >
      <div className="py-6">
        <div className="flex items-center justify-center mb-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
        </div>

        <div className="text-center mb-6">
          <Title level={4} className="mb-2">
            Are you sure you want to delete this team member?
          </Title>
          <Text type="secondary" className="text-base">
            You are about to delete{" "}
            <span className="font-semibold text-gray-900">"{memberName}"</span>.
            This action cannot be undone.
          </Text>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <Text strong className="text-red-800">
                Warning
              </Text>
              <Text className="text-red-700 block mt-1">
                Deleting this team member will remove their account, access
                permissions, and all associated data permanently.
              </Text>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
          <Button size="large" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            type="primary"
            danger
            size="large"
            onClick={onConfirm}
            loading={loading}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete Member"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
