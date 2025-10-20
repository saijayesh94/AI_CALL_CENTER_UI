import React, { useEffect, useRef } from "react";
import { List, Typography, Card, Skeleton } from "antd";
import CallComponent from "../CallComponent";

const { Text } = Typography;

const ChatMessageItem = ({ conversationData, callTriggers = [], setDone }) => {
  const bottomRef = useRef(null);

  const parseContent = (content, role) => {
    if (role === "assistant") {
      try {
        const parsed = JSON.parse(content);

        // Task 2: Handle "none" response from backend
        if (parsed.response === "none") {
          setDone(true);
          return [
            "Thank you for using BBMP Citizen Assist. Your issue has been submitted successfully.",
          ];
        }

        return [parsed.response];
      } catch {
        return [content];
      }
    }

    if (role === "loading") {
      return ["loading"];
    }

    return [content];
  };

  // Flatten messages for rendering
  const flatMessages = conversationData.flatMap((data, index) =>
    parseContent(data.content, data.role).map((item, subIndex) => ({
      ...data,
      contentItem: item,
      key: `${data.id || index}-${subIndex}`,
      subIndex,
      index,
    }))
  );

  let renderedMessages = [...flatMessages];

  // Insert CallComponent after last assistant message
  const lastAssistantIndex = renderedMessages
    .map((msg, i) => (msg.role === "assistant" ? i : -1))
    .filter((i) => i !== -1)
    .pop();

  if (lastAssistantIndex !== undefined) {
    callTriggers.forEach((trigger, idx) => {
      renderedMessages.splice(lastAssistantIndex + 1 + idx, 0, {
        id: `call-component-${trigger}`,
        role: "assistant",
        isCallComponent: true,
        key: `call-component-${trigger}`,
      });
    });
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversationData, callTriggers]);

  return (
    <>
      <List
        itemLayout="horizontal"
        dataSource={renderedMessages}
        renderItem={(data) => {
          // Task 1: Render Skeleton for loading messages
          if (data.contentItem === "loading") {
            return (
              <List.Item
                key={data.key}
                style={{
                  display: "flex",
                  justifyContent: "flex-start",
                  padding: "8px 0",
                }}
              >
                <div style={{ width: "70%" }}>
                  <Text
                    style={{
                      color: "#888",
                      fontSize: 12,
                      marginBottom: 4,
                    }}
                  >
                    Assistant
                  </Text>
                  {/* <Card
                    style={{
                      backgroundColor: "#1e1e1e",
                      borderRadius: 8,
                      border: "1px solid #333",
                      // width: "100%",
                    }}
                    // bodyStyle={{ padding: "10px 14px" }}
                  > */}
                  <Skeleton
                    active
                    shape="square"
                    size="large"
                    // block={true}
                    paragraph={false}
                  />
                  {/* </Card> */}
                </div>
              </List.Item>
            );
          }

          // Task 3: Render CallComponent if needed
          if (data.isCallComponent) {
            return (
              <List.Item
                key={data.key}
                style={{
                  display: "flex",
                  justifyContent: "flex-start",
                  padding: "8px 0",
                }}
              >
                <div style={{ maxWidth: "40%" }}>
                  <Text
                    style={{
                      color: "#888",
                      fontSize: 12,
                      marginBottom: 4,
                    }}
                  >
                    Assistant
                  </Text>
                  <CallComponent />
                </div>
              </List.Item>
            );
          }

          // Normal user or assistant message
          return (
            <List.Item
              key={data.key}
              style={{
                display: "flex",
                justifyContent: "flex-start",
                padding: "8px 0",
              }}
            >
              <div style={{ maxWidth: "70%" }}>
                <Text
                  style={{
                    color: "#888",
                    fontSize: 12,
                    marginBottom: 4,
                  }}
                >
                  {data.role === "assistant" ? "Assistant" : "User"}
                </Text>
                <Card
                  style={{
                    backgroundColor:
                      data.role === "assistant" ? "#1e1e1e" : "#2a2a2a",
                    borderRadius: 8,
                    border: "1px solid #333",
                  }}
                  bodyStyle={{ padding: "10px 14px" }}
                >
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 14,
                      lineHeight: "20px",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {data.contentItem}
                  </Text>
                </Card>
              </div>
            </List.Item>
          );
        }}
      />
      <div ref={bottomRef} />
    </>
  );
};

export default ChatMessageItem;
