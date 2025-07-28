"use client";
import { motion } from "framer-motion";
import { User, Settings, Shield, Bell } from "lucide-react";

export default function MyAccountPage() {
  return (
    <div className="p-4 lg:p-6">
      <div className="mb-4 lg:mb-6">
        <h1 className="text-xl lg:text-2xl font-semibold text-gray-900">
          My Account
        </h1>
        <p className="text-gray-600 mt-2 text-sm lg:text-base">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{
              scale: 1.03,
              boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
              borderColor: "#2563eb",
            }}
            className="bg-white rounded-lg border border-gray-200 p-4 lg:p-6 transition-all cursor-pointer"
          >
            {i === 0 && (
              <>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      Profile Information
                    </h3>
                    <p className="text-sm text-gray-500">
                      Update your personal details
                    </p>
                  </div>
                </div>
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Edit Profile
                </button>
              </>
            )}
            {i === 1 && (
              <>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Settings className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      Account Settings
                    </h3>
                    <p className="text-sm text-gray-500">
                      Manage your account preferences
                    </p>
                  </div>
                </div>
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Manage Settings
                </button>
              </>
            )}
            {i === 2 && (
              <>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      Security
                    </h3>
                    <p className="text-sm text-gray-500">
                      Update password and security settings
                    </p>
                  </div>
                </div>
                <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                  Security Settings
                </button>
              </>
            )}
            {i === 3 && (
              <>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <Bell className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      Notifications
                    </h3>
                    <p className="text-sm text-gray-500">
                      Manage your notification preferences
                    </p>
                  </div>
                </div>
                <button className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                  Notification Settings
                </button>
              </>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
