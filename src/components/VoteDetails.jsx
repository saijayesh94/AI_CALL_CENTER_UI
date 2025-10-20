// import React, { useState } from "react";
// import {
//   Card,
//   Typography,
//   Row,
//   Col,
//   Space,
//   Tag,
//   Divider,
//   Button,
//   Input,
//   List,
// } from "antd";

// const { Text, Title, Paragraph } = Typography;
// const { TextArea } = Input;

// function VoteDetails({ data }) {
//   const [votes, setVotes] = useState(data.votesSummary);
//   const [comments, setComments] = useState([]);
//   const [commentText, setCommentText] = useState("");

//   function handleVote(type) {
//     const newVotes = { ...votes };

//     newVotes[type].count = (newVotes[type].count || 0) + 1;

//     const total =
//       (newVotes.yes.count || 0) +
//       (newVotes.no.count || 0) +
//       (newVotes.abstain.count || 0);

//     newVotes.yes.percentage = Math.round(
//       ((newVotes.yes.count || 0) / total) * 100
//     );
//     newVotes.no.percentage = Math.round(
//       ((newVotes.no.count || 0) / total) * 100
//     );
//     newVotes.abstain.percentage =
//       100 - newVotes.yes.percentage - newVotes.no.percentage;

//     setVotes(newVotes);
//   }

//   function handlePostComment() {
//     if (!commentText.trim()) return;
//     const newComment = {
//       author: "You",
//       text: commentText.trim(),
//       timestamp: new Date().toISOString(),
//     };
//     setComments([newComment, ...comments]);
//     setCommentText("");
//   }

//   return (
//     <Card bordered={false} style={{ backgroundColor: "#000", color: "#fff" }}>
//       {/* Top info */}
//       <Row gutter={[24, 24]}>
//         <Col xs={24} md={12}>
//           <Space direction="vertical" size={6}>
//             <Text type="secondary">Status</Text>
//             <Tag color="#87d068">{data.status}</Tag>
//             <Text type="secondary">Category</Text>
//             <Text>{data.category}</Text>
//             <Text type="secondary">Date Created</Text>
//             <Text>{new Date(data.dateRaised).toLocaleString()}</Text>
//           </Space>
//         </Col>

//         <Col xs={24} md={12}>
//           <Space direction="vertical" size={6}>
//             <Text type="secondary">Priority</Text>
//             <Tag color="#f50">{data.priority}</Tag>
//             <Text type="secondary">End Date</Text>
//             <Text>{new Date(data.lastDate).toLocaleString()}</Text>
//           </Space>
//         </Col>
//       </Row>

//       <Divider style={{ borderColor: "rgba(255,255,255,0.1)" }} />

//       {/* Vote percentages */}
//       <Row
//         gutter={[16, 16]}
//         justify="space-around"
//         align="middle"
//         style={{
//           borderRadius: 12,
//           backgroundColor: "#1f1f1f",
//           padding: 24,
//           textAlign: "center",
//         }}
//       >
//         {["yes", "no", "abstain"].map((type) => (
//           <Col xs={8} key={type}>
//             <Title
//               level={2}
//               style={{
//                 margin: 0,
//                 color:
//                   type === "yes"
//                     ? "#4ade80"
//                     : type === "no"
//                     ? "#ef4444"
//                     : "#eab308",
//               }}
//             >
//               {votes?.[type]?.percentage}%
//             </Title>
//             <Text type="secondary">
//               {type.charAt(0).toUpperCase() + type.slice(1)} Votes (
//               {votes?.[type]?.count})
//             </Text>
//           </Col>
//         ))}
//       </Row>

//       <Divider style={{ borderColor: "rgba(255,255,255,0.1)" }} />

//       {/* Voting Buttons */}
//       <Row gutter={[16, 16]} justify="center" style={{ marginBottom: 24 }}>
//         <Col xs={8}>
//           <Button
//             onClick={() => handleVote("yes")}
//             block
//             style={{
//               background: "#4ade80",
//               color: "#000",
//               borderRadius: 8,
//               fontWeight: 600,
//             }}
//           >
//             Vote Yes
//           </Button>
//         </Col>
//         <Col xs={8}>
//           <Button
//             onClick={() => handleVote("no")}
//             block
//             style={{
//               background: "#ef4444",
//               color: "#fff",
//               borderRadius: 8,
//               fontWeight: 600,
//             }}
//           >
//             Vote No
//           </Button>
//         </Col>
//         <Col xs={8}>
//           <Button
//             onClick={() => handleVote("abstain")}
//             block
//             style={{
//               background: "#eab308",
//               color: "#111827",
//               borderRadius: 8,
//               fontWeight: 600,
//             }}
//           >
//             Abstain
//           </Button>
//         </Col>
//       </Row>

//       <Divider style={{ borderColor: "rgba(255,255,255,0.1)" }} />

//       {/* Description */}
//       <Row>
//         <Col span={24}>
//           <Title level={4} style={{ color: "#fff" }}>
//             Description
//           </Title>
//           <Paragraph>{data.description}</Paragraph>
//         </Col>
//       </Row>

//       <Divider style={{ borderColor: "rgba(255,255,255,0.1)" }} />

//       {/* Comments */}
//       <Title level={4} style={{ color: "#fff" }}>
//         Comments
//       </Title>
//       <List
//         style={{ maxHeight: 180, overflowY: "auto" }}
//         dataSource={comments}
//         renderItem={(item) => (
//           <List.Item>
//             <List.Item.Meta title={item.author} description={item.text} />
//           </List.Item>
//         )}
//       />
//       <Row
//         gutter={[8, 8]}
//         justify="space-between"
//         align="middle"
//         style={{ marginTop: 8 }}
//       >
//         <Col span={18}>
//           <TextArea
//             rows={2}
//             placeholder="Add your comment..."
//             value={commentText}
//             onChange={(e) => setCommentText(e.target.value)}
//           />
//         </Col>
//         <Col span={6}>
//           <Button block onClick={handlePostComment}>
//             Post
//           </Button>
//         </Col>
//       </Row>
//     </Card>
//   );
// }

// export default VoteDetails;

import React, { useState, useEffect } from "react";
import {
  Card,
  Typography,
  Row,
  Col,
  Space,
  Tag,
  Divider,
  Button,
  Input,
  List,
  message,
} from "antd";
import { castVote } from "../components/api/api";

const { Text, Title, Paragraph } = Typography;
const { TextArea } = Input;

function VoteDetails({ data, id }) {
  const [votes, setVotes] = useState(data.votesSummary);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [hasVoted, setHasVoted] = useState(false);

  console.log("voteid", id);

  // ✅ Check if user already voted
  useEffect(() => {
    if (data.voters && Array.isArray(data.voters)) {
      try {
        // decode token or read stored user ID
        const token = localStorage.getItem("token");
        if (token) {
          const decoded = JSON.parse(atob(token.split(".")[1]));
          const userId = decoded.id || decoded.userId;
          const alreadyVoted = data.voters.some((v) => v.userId === userId);
          setHasVoted(alreadyVoted);
        }
      } catch (err) {
        console.warn("⚠️ Could not decode token:", err);
      }
    }
  }, [data]);

  // ✅ Handle vote action
  const handleVote = async (type) => {
    if (hasVoted) {
      message.warning("You have already voted on this proposal.");
      return;
    }

    try {
      const payload = {
        voteId: id,
        voteType: type,
      };
      console.log("payload", payload);
      const resp = await castVote(payload);

      if (resp.status === "success") {
        setVotes(resp.votesSummary);
        setHasVoted(true);
        message.success("Vote cast successfully!");
      } else if (resp.error === "User has already voted.") {
        message.warning("You have already voted on this proposal.");
        setHasVoted(true);
      } else {
        message.error(resp.error || "Error casting vote.");
      }
    } catch (err) {
      message.error("Error casting vote. Try again.");
      console.error("Vote cast error:", err);
    }
  };

  // ✅ Handle comment posting
  const handlePostComment = () => {
    if (!commentText.trim()) return;
    const newComment = {
      author: "You",
      text: commentText.trim(),
      timestamp: new Date().toISOString(),
    };
    setComments([newComment, ...comments]);
    setCommentText("");
  };

  return (
    <Card bordered={false} style={{ backgroundColor: "#000", color: "#fff" }}>
      {/* Top Info */}
      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          <Space direction="vertical" size={6}>
            <Text type="secondary">Status</Text>
            <Tag color="#87d068">{data.status}</Tag>
            <Text type="secondary">Category</Text>
            <Text>{data.category}</Text>
            <Text type="secondary">Date Created</Text>
            <Text>{new Date(data.dateRaised).toLocaleString()}</Text>
          </Space>
        </Col>

        <Col xs={24} md={12}>
          <Space direction="vertical" size={6}>
            <Text type="secondary">Priority</Text>
            <Tag color="#f50">{data.priority}</Tag>
            <Text type="secondary">End Date</Text>
            <Text>{new Date(data.lastDate).toLocaleString()}</Text>
          </Space>
        </Col>
      </Row>

      <Divider style={{ borderColor: "rgba(255,255,255,0.1)" }} />

      {/* Vote Percentages */}
      <Row
        gutter={[16, 16]}
        justify="space-around"
        align="middle"
        style={{
          borderRadius: 12,
          backgroundColor: "#1f1f1f",
          padding: 24,
          textAlign: "center",
        }}
      >
        {["yes", "no", "abstain"].map((type) => (
          <Col xs={8} key={type}>
            <Title
              level={2}
              style={{
                margin: 0,
                color:
                  type === "yes"
                    ? "#4ade80"
                    : type === "no"
                    ? "#ef4444"
                    : "#eab308",
              }}
            >
              {votes?.[type]?.percentage ?? 0}%
            </Title>
            <Text type="secondary">
              {type.charAt(0).toUpperCase() + type.slice(1)} Votes (
              {votes?.[type]?.count ?? 0})
            </Text>
          </Col>
        ))}
      </Row>

      <Divider style={{ borderColor: "rgba(255,255,255,0.1)" }} />

      {/* Voting Buttons */}
      <Row gutter={[16, 16]} justify="center" style={{ marginBottom: 24 }}>
        <Col xs={8}>
          <Button
            onClick={() => handleVote("yes")}
            block
            style={{
              background: "#4ade80",
              color: "#000",
              borderRadius: 8,
              fontWeight: 600,
            }}
          >
            Vote Yes
          </Button>
        </Col>
        <Col xs={8}>
          <Button
            onClick={() => handleVote("no")}
            block
            style={{
              background: "#ef4444",
              color: "#fff",
              borderRadius: 8,
              fontWeight: 600,
            }}
          >
            Vote No
          </Button>
        </Col>
        <Col xs={8}>
          <Button
            onClick={() => handleVote("abstain")}
            block
            style={{
              background: "#eab308",
              color: "#111827",
              borderRadius: 8,
              fontWeight: 600,
            }}
          >
            Abstain
          </Button>
        </Col>
      </Row>

      <Divider style={{ borderColor: "rgba(255,255,255,0.1)" }} />

      {/* Description */}
      <Row>
        <Col span={24}>
          <Title level={4} style={{ color: "#fff" }}>
            Description
          </Title>
          <Paragraph>{data.description}</Paragraph>
        </Col>
      </Row>

      <Divider style={{ borderColor: "rgba(255,255,255,0.1)" }} />

      {/* Comments */}
      <Title level={4} style={{ color: "#fff" }}>
        Comments
      </Title>
      <List
        style={{ maxHeight: 180, overflowY: "auto" }}
        dataSource={comments}
        renderItem={(item) => (
          <List.Item>
            <List.Item.Meta title={item.author} description={item.text} />
          </List.Item>
        )}
      />
      <Row
        gutter={[8, 8]}
        justify="space-between"
        align="middle"
        style={{ marginTop: 8 }}
      >
        <Col span={18}>
          <TextArea
            rows={2}
            placeholder="Add your comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
        </Col>
        <Col span={6}>
          <Button block onClick={handlePostComment}>
            Post
          </Button>
        </Col>
      </Row>
    </Card>
  );
}

export default VoteDetails;
