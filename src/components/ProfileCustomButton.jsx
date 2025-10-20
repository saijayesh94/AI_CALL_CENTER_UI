import React, { useState } from "react";
import { MenuOutlined, BellOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Drawer } from "antd";
import { Avatar, Space } from "antd";
import { useNavigate } from "react-router-dom";

const ProfileCustomButton = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Custom Button */}
      <div
        onClick={() => setDrawerVisible(true)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "6px 12px",
          // background: "#1677ff",
          borderRadius: "6px",
          cursor: "pointer",
          transition: "0.3s",
        }}
        // onMouseEnter={(e) => (e.currentTarget.style.background = "#0958d9")}
        // onMouseLeave={(e) => (e.currentTarget.style.background = "#1677ff")}
      >
        <MenuOutlined style={{ color: "white", fontSize: 18 }} />
        <Avatar style={{ backgroundColor: "#000" }} icon={<UserOutlined />} />
      </div>
    </>
  );
};

export default ProfileCustomButton;
