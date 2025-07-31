"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";
import { Form, Input, Checkbox, Button } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useAuth } from "@/context/AuthContext";
import { useMessageApi } from "@/context/MessageContext";
import { apiPatterns } from "@/utils/apiUtils";

export default function SignInPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const message = useMessageApi();

  const handleSubmit = async (values) => {
    setIsLoading(true);

    const result = await apiPatterns.post(
      "/api/auth/signin",
      {
        email: values.email,
        password: values.password,
      },
      message,
      {
        showSuccess: false, // We'll handle success manually for redirect
        successMessage: "Sign in successful!",
        onSuccess: (data) => {
          // Use auth context to login
          login(data.data.user, data.data.token);

          // Show success message
          message.success("Sign in successful! Redirecting to dashboard...");

          // Redirect to dashboard after a short delay
          setTimeout(() => {
            window.location.href = "/analytics/overview";
          }, 1000);
        },
      }
    );

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col lg:flex-row">
      {/* Left Side - Branding */}
      <div className="lg:w-1/2 bg-black flex items-center justify-center p-8 lg:p-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left max-w-md"
        >
          {/* Logo */}
          <div className="mb-8">
            <img
              src="/apple. logo.png"
              alt="AppleDot Studio"
              className="h-16 w-auto mx-auto lg:mx-0 mb-6"
            />
          </div>

          {/* Welcome Text */}
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Welcome Back
          </h1>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Sign in to your AppleDot Studio Partner Center and continue managing
            your creators, campaigns, and analytics.
          </p>

          {/* Features List */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-gray-300">
                Manage creators and partnerships
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-gray-300">Track campaign performance</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-gray-300">Access detailed analytics</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Side - Sign In Form */}
      <div className="lg:w-1/2 bg-gray-900 flex items-center justify-center p-8 lg:p-16">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <img
              src="/apple. logo.png"
              alt="AppleDot Studio"
              className="h-12 w-auto mx-auto"
            />
          </div>

          {/* Form Header */}
          <div className="text-center lg:text-left mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Sign In</h2>
            <p className="text-gray-400">
              Enter your credentials to access your account
            </p>
          </div>

          {/* Sign In Form */}
          <Form
            name="signin"
            onFinish={handleSubmit}
            layout="vertical"
            className="space-y-6"
            requiredMark={false}
          >
            {/* Email Field */}
            <Form.Item
              name="email"
              label={<span className="text-gray-300">Email Address</span>}
              rules={[
                { required: true, message: "Please enter your email!" },
                { type: "email", message: "Please enter a valid email!" },
              ]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="Enter your email"
                size="large"
                className=""
              />
            </Form.Item>

            {/* Password Field */}
            <Form.Item
              name="password"
              label={<span className="text-gray-300">Password</span>}
              rules={[
                { required: true, message: "Please enter your password!" },
                { min: 6, message: "Password must be at least 6 characters!" },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="Enter your password"
                size="large"
                className="text-white"
              />
            </Form.Item>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox className="text-gray-300">Remember me</Checkbox>
              </Form.Item>
              <Link
                href="/forgot-password"
                className="text-sm text-blue-500 hover:text-blue-400 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Sign In Button */}
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={isLoading}
                size="large"
                className="w-full bg-blue-600 hover:bg-blue-700 border-blue-600 hover:border-blue-700 h-12 text-base font-medium"
                icon={!isLoading && <ArrowRight className="w-4 h-4" />}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </Form.Item>
          </Form>
        </motion.div>
      </div>
    </div>
  );
}
