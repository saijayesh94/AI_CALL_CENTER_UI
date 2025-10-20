import React from "react";
import { Card, List, Badge, Progress, Typography, Tag } from "antd";

const { Title, Text } = Typography;

const VoteCard = ({ vote }) => {
  // Dynamic color setup based on status
  const statusColors = {
    Active: "green",
    Complete: "blue",
    Upcoming: "orange",
  };

  return (
    <Card
      bordered={false}
      style={{
        background: "#1a1a1a",
        color: "#fff",
        borderRadius: 12,
        // padding: "16px 20px",
        // marginBottom: 16,
        width: 400,
        height: 176,
        margin: "3px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          // marginBottom: 8,
        }}
      >
        <Text style={{ color: "#ccc" }}>{vote.id}</Text>
        <Tag
          color={statusColors[vote.status] || "default"}
          style={{
            textTransform: "uppercase",
            borderRadius: "8px",
            fontWeight: 500,
          }}
        >
          {vote.status}
        </Tag>
      </div>

      {/* Title */}
      <Title
        level={4}
        style={{
          color: "#fff",
          marginBottom: 0,
          marginTop: 2,
          lineHeight: 1.2,
        }}
      >
        {vote.title}
      </Title>

      {/* Description */}
      <Text
        style={{
          color: "#999",
          display: "block",
          marginBottom: 6,
        }}
        ellipsis
      >
        {vote.description}
      </Text>

      {/* Progress Bar */}
      <Progress
        percent={vote.progress}
        showInfo={false}
        strokeColor="#52c41a"
        strokeWidth={8}
        trailColor="#333"
        style={{ marginBottom: 6 }}
      />

      {/* Footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          color: "#aaa",
        }}
      >
        <Text>{vote.category}</Text>
        <Text style={{ color: "#1890ff" }}>
          {vote.participation}% Participation
        </Text>
      </div>
    </Card>
  );
};

export default VoteCard;
