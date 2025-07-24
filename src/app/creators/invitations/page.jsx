"use client";
import { motion } from "framer-motion";
import { Mail, Clock, CheckCircle, XCircle } from "lucide-react";

export default function InvitationHistoryPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Invitation History</h1>
        <p className="text-gray-600 mt-2">Track your creator invitations and responses</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Invitation History</h3>
          <p className="text-gray-500 mb-6">This section will contain invitation tracking and history features.</p>
        </div>
      </div>
    </div>
  );
} 