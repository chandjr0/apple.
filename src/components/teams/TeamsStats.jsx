import { Row, Col, Card, Typography } from "antd";
import { Users, CheckCircle, Clock } from "lucide-react";

const { Text } = Typography;

export default function TeamsStats({ stats = {} }) {
  // Ensure stats has default values
  const safeStats = {
    totalTeams: 0,
    activeTeams: 0,
    totalMembers: 0,
    ...stats,
  };
  return (
    <Row gutter={[16, 16]} className="mb-6">
      <Col xs={24} sm={12} lg={8}>
        <Card className="shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <Text type="secondary" className="text-xs sm:text-sm">
                Total Teams
              </Text>
              <div className="text-xl sm:text-2xl font-semibold text-gray-900">
                {safeStats.totalTeams}
              </div>
            </div>
            <Users className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
          </div>
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={8}>
        <Card className="shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <Text type="secondary" className="text-xs sm:text-sm">
                Members
              </Text>
              <div className="text-xl sm:text-2xl font-semibold text-gray-900">
                {safeStats.totalMembers}
              </div>
            </div>
            <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
          </div>
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={8}>
        <Card className="shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <Text type="secondary" className="text-xs sm:text-sm">
                Active Teams
              </Text>
              <div className="text-xl sm:text-2xl font-semibold text-gray-900">
                {safeStats.activeTeams}
              </div>
            </div>
            <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600" />
          </div>
        </Card>
      </Col>
    </Row>
  );
}
