import { Card, Row, Col, Statistic } from "antd";
import { Users, CheckCircle, UserX } from "lucide-react";

export default function TeamMembersStats({ stats = {} }) {
  const safeStats = {
    totalMembers: 0,
    activeMembers: 0,
    inactiveMembers: 0,
    ...stats,
  };

  return (
    <Row gutter={[16, 16]} className="mb-6">
      <Col xs={24} sm={12} lg={8}>
        <Card className="shadow-sm">
          <Statistic
            title="Total Members"
            value={safeStats.totalMembers}
            prefix={<Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />}
            valueStyle={{ color: "#1f2937" }}
            className="text-sm sm:text-base"
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={8}>
        <Card className="shadow-sm">
          <Statistic
            title="Active Members"
            value={safeStats.activeMembers}
            prefix={
              <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
            }
            valueStyle={{ color: "#059669" }}
            className="text-sm sm:text-base"
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={8}>
        <Card className="shadow-sm">
          <Statistic
            title="Inactive Members"
            value={safeStats.inactiveMembers}
            prefix={<UserX className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />}
            valueStyle={{ color: "#dc2626" }}
            className="text-sm sm:text-base"
          />
        </Card>
      </Col>
    </Row>
  );
}
