import React, { useState } from "react";
import {
  Row,
  Col,
  Card,
  Tag,
  Typography,
  Button,
  Space,
  Timeline,
  Avatar,
  List,
  Comment,
  Input,
  Divider,
  Tooltip,
} from "antd";
import {
  ShareAltOutlined,
  ExportOutlined,
  FileTextOutlined,
} from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

function VoteDetails({ data: initialData }) {
  const defaultData = {
    status: "Active",
    priority: "High Priority",
    category: "Community Development",
    organizer: "Neighborhood Council",
    dateCreated: "2025-09-01T10:00:00Z",
    endDate: "2025-10-15T18:00:00Z",
    votes: {
      yes: { count: 245, percentage: 72 },
      no: { count: 67, percentage: 20 },
      abstain: { count: 30, percentage: 9 },
    },
    description:
      "This proposal requests funds and volunteer time to refurbish the community park: new benches, lighting, and planting native trees.",
    quorum: 100,
    timeline: [
      {
        date: "2025-10-01",
        title: "Public Hearing",
        description: "Public hearing and Q&A session",
      },
      {
        date: "2025-09-15",
        title: "Proposal Published",
        description: "Initial proposal published to community portal",
      },
    ],
    participants: [
      { initials: "JS", name: "John Smith" },
      { initials: "AR", name: "Asha Rao" },
      { initials: "MK", name: "M. Kumar" },
      { initials: "LP", name: "Lina Patel" },
      { initials: "BT", name: "Ben Thomas" },
      { initials: "SR", name: "S. Reddy" },
      { initials: "VN", name: "V. Nair" },
      { initials: "ZG", name: "Zara Gomez" },
      { initials: "+", name: "More" },
    ],
    comments: [
      {
        author: "Asha Rao",
        text: "Great idea — I support planting more native trees!",
        timestamp: "2025-09-20T12:30:00Z",
      },
      {
        author: "John Smith",
        text: "Can we add a bike rack to the plan?",
        timestamp: "2025-09-21T08:15:00Z",
      },
    ],
  };

  const data = initialData || defaultData;
  const [votes, setVotes] = useState(data.votes);
  const [comments, setComments] = useState(data.comments || []);
  const [commentText, setCommentText] = useState("");

  // const pillStyle = { borderRadius: 999, padding: "4px 12px", fontWeight: 600 };

  function handleVote(type) {
    // Local state update — in real app call API
    const newVotes = { ...votes };
    newVotes[type].count = (newVotes[type].count || 0) + 1;
    const total =
      (newVotes.yes.count || 0) +
      (newVotes.no.count || 0) +
      (newVotes.abstain.count || 0);
    newVotes.yes.percentage = Math.round(
      ((newVotes.yes.count || 0) / total) * 100
    );
    newVotes.no.percentage = Math.round(
      ((newVotes.no.count || 0) / total) * 100
    );
    newVotes.abstain.percentage =
      100 - newVotes.yes.percentage - newVotes.no.percentage;
    setVotes(newVotes);
    // Example side-effect
    console.log(`Voted ${type}`, newVotes);
  }

  function handlePostComment() {
    if (!commentText.trim()) return;
    const newComment = {
      author: "You",
      text: commentText.trim(),
      timestamp: new Date().toISOString(),
    };
    setComments([newComment, ...comments]);
    setCommentText("");
    console.log("Posted comment:", newComment);
  }

  return (
    <div>
      <Card bordered={false}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} md={12}>
            <Space direction="vertical" style={{ width: "100%" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Text type="secondary">Status</Text>
                <Tag
                  style={{
                    // ...pillStyle,
                    background: "rgba(34,197,94,0.12)",
                    color: "#4ade80",
                  }}
                >
                  {data.status}
                </Tag>
                <Text type="secondary">Category</Text>
                <Text strong style={{ color: "#fff" }}>
                  {data.category}
                </Text>
              </div>

              <div>
                <Text type="secondary">Date Created</Text>
                <div>
                  <Text style={{ color: "#fff" }}>
                    {new Date(data.dateCreated).toLocaleString()}
                  </Text>
                </div>
              </div>
            </Space>
          </Col>

          <Col xs={24} md={12}>
            <Space
              direction="vertical"
              style={{ width: "100%", alignItems: "flex-end" }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                <Text type="secondary">Priority</Text>
                <Tag
                  style={{
                    // ...pillStyle,
                    background: "rgba(239,68,68,0.12)",
                    color: "#ef4444",
                  }}
                >
                  {data.priority}
                </Tag>
                <Text type="secondary">Organizer</Text>
                <Text strong style={{ color: "#fff" }}>
                  {data.organizer}
                </Text>
              </div>

              <div style={{ textAlign: "right" }}>
                <Text type="secondary">End Date</Text>
                <div>
                  <Text style={{ color: "#fff" }}>
                    {new Date(data.endDate).toLocaleString()}
                  </Text>
                </div>
              </div>
            </Space>
          </Col>
        </Row>

        <Divider style={{ borderColor: "rgba(255,255,255,0.06)" }} />

        {/* Voting Results */}
        <Row gutter={[16, 16]} style={{ textAlign: "center" }}>
          <Col xs={24} sm={8}>
            <div>
              <Title level={2} style={{ margin: 0, color: "#4ade80" }}>
                {votes.yes.percentage}%
              </Title>
              <Text type="secondary">Yes Votes ({votes.yes.count})</Text>
            </div>
          </Col>

          <Col xs={24} sm={8}>
            <div>
              <Title level={2} style={{ margin: 0, color: "#ef4444" }}>
                {votes.no.percentage}%
              </Title>
              <Text type="secondary">No Votes ({votes.no.count})</Text>
            </div>
          </Col>

          <Col xs={24} sm={8}>
            <div>
              <Title level={2} style={{ margin: 0, color: "#eab308" }}>
                {votes.abstain.percentage}%
              </Title>
              <Text type="secondary">Abstain ({votes.abstain.count})</Text>
            </div>
          </Col>
        </Row>

        <Divider style={{ borderColor: "rgba(255,255,255,0.06)" }} />

        {/* Action Buttons */}
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={8}>
            <Button
              block
              onClick={() => handleVote("yes")}
              style={{
                background: "#4ade80",
                color: "#000",
                border: "none",
                borderRadius: 8,
                fontWeight: 600,
              }}
            >
              Vote Yes
            </Button>
          </Col>
          <Col xs={24} sm={8}>
            <Button
              block
              onClick={() => handleVote("no")}
              style={{
                background: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                fontWeight: 600,
              }}
            >
              Vote No
            </Button>
          </Col>
          <Col xs={24} sm={8}>
            <Button
              block
              onClick={() => handleVote("abstain")}
              style={{
                background: "#eab308",
                color: "#111827",
                border: "none",
                borderRadius: 8,
                fontWeight: 600,
              }}
            >
              Abstain
            </Button>
          </Col>
        </Row>

        <Divider style={{ borderColor: "rgba(255,255,255,0.06)" }} />

        {/* Description Section */}
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={16}>
            <Title level={4} style={{ color: "#fff", marginBottom: 8 }}>
              Description
            </Title>
            <Paragraph style={{ color: "#d1d5db" }}>
              {data.description}
            </Paragraph>

            <Space size="large">
              <Text>
                <span role="img" aria-label="organizer">
                  👤
                </span>{" "}
                Organized by:{" "}
                <Text strong style={{ color: "#fff" }}>
                  {data.organizer}
                </Text>
              </Text>
              <Text>
                <span role="img" aria-label="ends">
                  📅
                </span>{" "}
                Ends:{" "}
                <Text strong style={{ color: "#fff" }}>
                  {new Date(data.endDate).toLocaleString()}
                </Text>
              </Text>
              <Text>
                <span role="img" aria-label="quorum">
                  ✓
                </span>{" "}
                Quorum:{" "}
                <Text strong style={{ color: "#fff" }}>
                  {data.quorum}
                </Text>
              </Text>
            </Space>

            <div style={{ marginTop: 12 }}>
              <Space>
                <Button
                  icon={<ShareAltOutlined />}
                  type="default"
                  style={{
                    background: "#1f2937",
                    color: "#fff",
                    border: "none",
                  }}
                >
                  Share Voting
                </Button>
                <Button
                  icon={<ExportOutlined />}
                  type="default"
                  style={{
                    background: "#1f2937",
                    color: "#fff",
                    border: "none",
                  }}
                >
                  Export Results
                </Button>
                <Button
                  icon={<FileTextOutlined />}
                  type="default"
                  style={{
                    background: "#1f2937",
                    color: "#fff",
                    border: "none",
                  }}
                >
                  View Full Proposal
                </Button>
              </Space>
            </div>
          </Col>

          {/* Timeline + Participants + Comments Column */}
          <Col xs={24} lg={8}>
            <Title level={4} style={{ color: "#fff" }}>
              Timeline
            </Title>
            <Timeline style={{ color: "#9ca3af" }} reverse>
              {data.timeline.map((t, i) => (
                <Timeline.Item key={i} color="#3b82f6">
                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Text type="secondary">{t.date}</Text>
                  </div>
                  <div>
                    <Text strong style={{ color: "#fff" }}>
                      {t.title}
                    </Text>
                    <div>
                      <Text type="secondary">{t.description}</Text>
                    </div>
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>

            <Divider style={{ borderColor: "rgba(255,255,255,0.06)" }} />

            <Title level={5} style={{ color: "#fff" }}>
              Participants ({data.participants.length})
            </Title>
            <div
              style={{
                display: "flex",
                gap: 8,
                overflowX: "auto",
                paddingBottom: 8,
              }}
            >
              {data.participants.map((p, idx) => (
                <Tooltip title={p.name} key={idx}>
                  <Avatar
                    style={{ background: "#3b82f6", verticalAlign: "middle" }}
                  >
                    {p.initials}
                  </Avatar>
                </Tooltip>
              ))}
            </div>
          </Col>
        </Row>

        <Divider style={{ borderColor: "rgba(255,255,255,0.06)" }} />

        {/* Comments Section */}
        <Title level={4} style={{ color: "#fff" }}>
          Comments
        </Title>
        <div style={{ marginBottom: 12 }}>
          <Row gutter={[8, 8]}>
            <Col xs={20} sm={22}>
              <TextArea
                placeholder="Add your comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                rows={2}
                style={{
                  background: "#0f1724",
                  color: "#fff",
                  borderRadius: 8,
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              />
            </Col>
            <Col xs={4} sm={2} style={{ textAlign: "right" }}>
              <Button
                type="primary"
                onClick={handlePostComment}
                style={{ background: "#1e40af", border: "none" }}
              >
                Post
              </Button>
            </Col>
          </Row>
        </div>

        <List
          itemLayout="horizontal"
          dataSource={comments}
          renderItem={(c) => (
            <Comment
              author={<Text style={{ color: "#fff" }}>{c.author}</Text>}
              avatar={<Avatar>{(c.author || "").slice(0, 2)}</Avatar>}
              content={
                <Paragraph style={{ color: "#e5e7eb", margin: 0 }}>
                  {c.text}
                </Paragraph>
              }
              datetime={
                <Text type="secondary">
                  {new Date(c.timestamp).toLocaleString()}
                </Text>
              }
            />
          )}
        />
      </Card>
    </div>
  );
}

export default VoteDetails;
