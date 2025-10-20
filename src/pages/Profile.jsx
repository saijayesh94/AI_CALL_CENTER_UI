import React, { useState } from "react";
import { Layout, Menu, Avatar, Typography, Divider, Card, theme } from "antd";
import {
  UserOutlined,
  LockOutlined,
  SettingOutlined,
  GlobalOutlined,
  BgColorsOutlined,
  BookOutlined,
  PhoneOutlined,
  InfoCircleOutlined,
  QuestionCircleOutlined,
} from "@ant-design/icons";
import CommunityGuidelinesContent from "../components/Profile/CommunityGuidelinedContent";
import DepartmentsContent from "../components/Profile/DepartmentsContent";
import EmergencyContactsContent from "../components/Profile/EmergencyContactsContent";
import SevaSindhuContent from "../components/Profile/SevaSindhuContent";

const { Title, Text } = Typography;
const { Sider, Content } = Layout;

function Profile() {
  const [activeSection, setActiveSection] = useState("Edit Profile");

  const menuItems = [
    {
      key: "account",
      label: "Account",
      type: "group",
      children: [
        { key: "Edit Profile", icon: <UserOutlined />, label: "Edit Profile" },
        // {
        //   key: "Change Password",
        //   icon: <LockOutlined />,
        //   label: "Change Password",
        // },
        // {
        //   key: "Privacy Settings",
        //   icon: <SettingOutlined />,
        //   label: "Privacy Settings",
        // },
      ],
    },
    {
      key: "preferences",
      label: "Preferences",
      type: "group",
      children: [
        { key: "Language", icon: <GlobalOutlined />, label: "Language" },
        // { key: "Theme", icon: <BgColorsOutlined />, label: "Theme" },
      ],
    },
    {
      key: "knowledge",
      label: "My Knowledge Base",
      type: "group",
      children: [
        {
          key: "Seva Sindhu",
          icon: <BookOutlined />,
          label: "Seva Sindhu",
        },
        { key: "Departments", icon: <BookOutlined />, label: "Departments" },
        // {
        //   key: "Complaint Process Guide",
        //   icon: <InfoCircleOutlined />,
        //   label: "Complaint Process Guide",
        // },
        {
          key: "Emergency Contacts",
          icon: <PhoneOutlined />,
          label: "Emergency Contacts",
        },
        {
          key: "Community Guidelines",
          icon: <QuestionCircleOutlined />,
          label: "Community Guidelines",
        },
      ],
    },
    {
      key: "support",
      label: "Support",
      type: "group",
      children: [
        { key: "Help", icon: <QuestionCircleOutlined />, label: "Help" },
        { key: "About App", icon: <InfoCircleOutlined />, label: "About App" },
      ],
    },
  ];

  // Content renderer
  const renderContent = () => {
    switch (activeSection) {
      case "Edit Profile":
        return "Here you can edit your profile details.";
      case "Change Password":
        return "Update your password here.";
      case "Privacy Settings":
        return "Adjust your privacy preferences.";
      case "Language":
        return "Select your preferred language.";
      case "Theme":
        return "Switch between light or dark themes.";
      case "Seva Sindhu":
        return <SevaSindhuContent />;
      case "Departments":
        return <DepartmentsContent />;
      case "Complaint Process Guide":
        return "Learn how to raise complaints.";
      case "Emergency Contacts":
        return <EmergencyContactsContent />;
      case "Community Guidelines":
        return <CommunityGuidelinesContent />;
      case "Help":
        return "Find help and support here.";
      case "About App":
        return "Learn more about this application.";
      default:
        return "Select an Option To view";
    }
  };

  return (
    <Layout style={{ height: "100vh" }}>
      {/* Left Navigation Panel */}
      <Sider
        width="38%"
        style={{
          // borderRight: "1px solid #e8e8e8",
          overflowY: "auto",
          scrollbarWidth: "none", // Firefox
          msOverflowStyle: "none", // IE/Edge
          backgroundColor: "#000",
        }}
      >
        {/* Header */}
        <Title level={3} style={{ marginBottom: 24 }}>
          Profile
        </Title>

        {/* Profile Card */}

        <Card
          bordered={false}
          style={{
            backgroundColor: "#000",
            color: "#fff",
            marginBottom: 24,
            // borderRadius: borderRadiusLG,
            padding: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            {/* Avatar */}
            <Avatar
              size={80}
              icon={<UserOutlined />}
              style={{
                backgroundColor: "#e0e0e0",
                color: "#555",
                border: "2px solid #ccc",
                flexShrink: 0,
              }}
            />

            {/* User Info */}
            <div style={{ textAlign: "left" }}>
              <Title
                level={4}
                style={{ margin: 0, color: "#fff", fontWeight: 600 }}
              >
                Name
              </Title>
              <Text style={{ display: "block", color: "#d9d9d9" }}>
                Name@gmail.com
              </Text>
              <Text style={{ fontSize: 12, color: "#aaa" }}>
                Member Since 2 days
              </Text>
            </div>
          </div>
        </Card>

        <Divider />

        {/* Navigation Menu */}
        <Menu
          mode="inline"
          items={menuItems}
          defaultSelectedKeys={[activeSection]}
          selectedKeys={[activeSection]}
          onClick={({ key }) => setActiveSection(key)}
          // style={{
          //   borderRight: 0,
          //   background: "transparent",
          // }}
        />
      </Sider>

      {/* Right Content Area */}
      <Layout>
        <Content
          style={{
            padding: "32px",
            paddingTop: "0px",
            // background: colorBgContainer,
            overflowY: "auto",
          }}
        >
          <Title level={3} style={{ marginBottom: 16 }}>
            {activeSection}
          </Title>
          <Card bordered={false}>
            {typeof renderContent() === "string" ? (
              <Text>{renderContent()}</Text>
            ) : (
              renderContent()
            )}
          </Card>
        </Content>
      </Layout>
    </Layout>
  );
}

export default Profile;
