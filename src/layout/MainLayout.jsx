import React, { useEffect, useState } from "react";
import { Layout, Button, Menu, Modal } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { fetchAllChats } from "../components/api/api";

const { Header, Content, Sider } = Layout;

const MainLayout = ({ children }) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const [conversationList, setConversationList] = useState([]);

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const resp = await fetchAllChats();
        if (resp?.status === "success") {
          setConversationList(resp?.chats || []);
        }
      } catch (err) {
        console.error("Error fetching chats:", err);
      }
    };

    fetchChats();
  }, []);

  const items = [
    { key: "1", label: "New Chat" },
    {
      key: "2",
      label: "Conversations",
      children: conversationList.map((conv) => ({
        key: conv.id,
        label: conv.name,
        // icon: <MessageOutlined />,
      })),
    },
    { key: "ticket", label: "Tickets" },
    { key: "vote", label: "Vote" },
    // { key: "setting", label: "Settings" },
  ];

  const handleMenuClick = (e) => {
    if (e.key === "1") {
      const data = "clear";
      navigate("/home", { state: { data } });
    } else if (e.key === "ticket") {
      navigate("/ticket");
    } else if (e.key === "vote") {
      navigate("/vote");
    } else if (e.key === "setting") {
      navigate("/setting");
    } else {
      // ✅ If it's a conversation id
      const data = e.key;
      navigate("/home", { state: { data } });
    }
  };

  return (
    <Layout style={{ minHeight: "100vh", backgroundColor: "#000" }}>
      {/* Header */}
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#000",
          borderBottom: "1px solid #303030",
          padding: "0 24px",
          height: 64,
        }}
      >
        <div
          style={{
            color: "white",
            fontWeight: "bold",
            fontSize: "18px",
            cursor: "pointer",
            userSelect: "none",
          }}
          onClick={() => navigate("/home")}
        >
          Fraction Labs
        </div>

        <Button
          type="text"
          onClick={() => navigate("/profile")}
          icon={<UserOutlined style={{ fontSize: 20, color: "white" }} />}
        />
      </Header>

      {/* Content with Sidebar */}
      <Layout style={{ flex: 1, overflow: "hidden" }}>
        <Sider
          breakpoint="md" // md corresponds to 768px by default
          collapsed={collapsed}
          // collapsedWidth={0}
          onBreakpoint={(broken) => setCollapsed(broken)}
          width={200}
          style={{
            backgroundColor: "#000",
            borderRight: "1px solid #303030",
            height: "calc(100vh - 64px)", // subtract header height
            overflowY: "auto",
          }}
        >
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["1"]}
            onClick={handleMenuClick}
            items={items}
            style={{
              background: "#000",
              borderRight: "none",
            }}
          />
        </Sider>
        <Content
          style={{
            backgroundColor: "#000",
            color: "#fff",
            padding: "24px",
            height: "calc(100vh - 64px)",
            overflowY: "auto",
            scrollbarWidth: "none", // Firefox
            msOverflowStyle: "none", // IE/Edge
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
