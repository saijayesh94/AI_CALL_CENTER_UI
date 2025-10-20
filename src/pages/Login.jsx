import React, { useState } from "react";
import {
  Form,
  Button,
  message,
  Typography,
  Divider,
  Input,
  Space,
  Card,
} from "antd";
import { useNavigate } from "react-router-dom";
import { GenerateOtp, ValidateOtp } from "../../src/components/api/api";

const Login = ({ userType = "candidate" }) => {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [form] = Form.useForm();
  const [generatingOtp, setGeneratingOtp] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const freeEmailProviders = [
    "gmail.com",
    "yahoo.com",
    "outlook.com",
    "hotmail.com",
    "protonmail.com",
    "icloud.com",
    "aol.com",
    "zoho.com",
    "yandex.com",
  ];

  const isValidEmail = (email, type) => {
    if (!email.includes("@")) return false;
    const domain = email.split("@")[1].toLowerCase();
    const isFreeEmail = freeEmailProviders.includes(domain);

    return type === "candidate" ? isFreeEmail : !isFreeEmail;
  };

  const getEmailErrorMessage = (type) => {
    return type === "candidate"
      ? "Please enter a valid personal email"
      : "Please enter a valid Company email";
  };

  const handleGenerateOtp = async () => {
    try {
      setGeneratingOtp(true);
      const email = form.getFieldValue("email");
      if (!email) {
        messageApi.warning("Please enter email first");
        return;
      }
      if (!isValidEmail(email, userType)) {
        messageApi.error(getEmailErrorMessage(userType));
        return;
      }
      const res = await GenerateOtp({ email });
      if (res.status === "success") {
        messageApi.success("OTP sent to your email");
      } else {
        messageApi.error(res.message || "Failed to send OTP");
      }
    } catch (e) {
      messageApi.error("Failed to send OTP");
    } finally {
      setGeneratingOtp(false);
    }
  };

  const onFinish = async (values) => {
    try {
      setSubmitting(true);
      if (!isValidEmail(values.email, userType)) {
        messageApi.error(getEmailErrorMessage(userType));
        return;
      }

      const response = await ValidateOtp({
        email: values.email,
        otp: values.otp,
      });

      if (response.status === "success") {
        localStorage.setItem("token", response.token);
        messageApi.success("Logged in successfully!");
        navigate("/home");
      } else {
        messageApi.error(response.message || "Invalid OTP");
      }
    } catch (err) {
      console.log("validate otp error", err);
      messageApi.error("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Card style={{ width: 400 }}>
        {contextHolder}

        <Typography.Title
          level={4}
          style={{ textAlign: "center", marginBottom: "24px" }}
        >
          Login/Register to your account
        </Typography.Title>

        <Form
          form={form}
          name="login-form"
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please input your Email!" }]}
          >
            <Space.Compact style={{ width: "100%" }}>
              <Input placeholder="Enter your email" />
              <Button
                onClick={handleGenerateOtp}
                type="default"
                loading={generatingOtp}
                disabled={generatingOtp}
              >
                Generate OTP
              </Button>
            </Space.Compact>
          </Form.Item>

          <Form.Item
            label="Enter OTP"
            name="otp"
            rules={[{ required: true, message: "Please input your OTP!" }]}
          >
            <Input.OTP length={4} style={{ justifyContent: "center" }} />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: "center" }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={submitting}
              disabled={submitting}
              size="large"
              style={{ width: "100%" }}
            >
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
