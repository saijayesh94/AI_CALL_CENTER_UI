import React, { useEffect, useState } from "react";
import { Row, Col, Skeleton } from "antd";
import SearchBar from "../components/ChatBody/SearchBar";
import ChatMessageItem from "../components/ChatBody/ChatMessageItem";
import { chatAPI, fetchChatDetails } from "../components/api/api";
import { useLocation } from "react-router-dom";
import VoiceModeOverlay from "./VoiceModeOverlay";

function Home() {
  const [callTriggers, setCallTriggers] = useState([]);
  const [conv, setConv] = useState([]);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [loading, setLoading] = useState(false); // ✅ Loading state
  const location = useLocation();
  const [done, setDone] = useState(false);
  const data = location?.state?.data;

  useEffect(() => {
    const fetchChat = async () => {
      setLoading(true); // start loading
      try {
        const payload = { id: data };
        const resp = await fetchChatDetails(payload);
        if (resp?.status === "success") {
          setConv(resp?.chatData?.chatData || []);
        }
      } catch (err) {
        console.error("Error fetching chats:", err);
      } finally {
        setLoading(false); // stop loading
      }
    };

    if (data === "clear") {
      setConv([]);
    } else {
      fetchChat();
    }
  }, [data, done]);

  const onMessageSend = async (data, voicemode = false) => {
    try {
      let Conversation = [...conv, { role: "user", content: data }];
      setConv([...Conversation, { role: "loading", content: "" }]);

      const payload = {
        conversation: Conversation,
        ...(voicemode !== undefined && { voicemode }),
      };
      const resp = await chatAPI(payload);
      if (resp?.status === "success") {
        const updatedConversation = resp?.conversation;
        setConv(updatedConversation);
        return {
          conversation: updatedConversation,
          voice: resp?.audio,
        };
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setConv([]);
    }
  };

  const toggleVoiceMode = () => setIsVoiceMode((prev) => !prev);

  return isVoiceMode ? (
    <VoiceModeOverlay
      toggleVoiceMode={toggleVoiceMode}
      onMessageSend={onMessageSend}
    />
  ) : (
    <Row
      justify="center"
      style={{
        height: "100%",
        backgroundColor: "#000",
      }}
    >
      <Col
        span={24}
        style={{
          maxWidth: 900,
          display: "flex",
          flexDirection: "column",
          height: "calc(100vh - 64px)", // header height accounted
          margin: "0 auto",
          padding: "16px 0",
        }}
      >
        {/* Messages */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            backgroundColor: "#111",
            padding: "16px",
            borderRadius: "10px",
            marginBottom: "16px",
            scrollbarWidth: "none", // Firefox
            msOverflowStyle: "none", // IE/Edge
          }}
        >
          {loading ? (
            // ✅ Skeleton while loading
            <Skeleton active paragraph={{ rows: 8 }} />
          ) : (
            <ChatMessageItem
              conversationData={conv}
              callTriggers={callTriggers}
              setDone={setDone}
            />
          )}
        </div>

        {/* Input Bar */}
        <div
          style={{
            flexShrink: 0,
            backgroundColor: "#111",
            padding: "12px 16px",
            borderRadius: "10px",
          }}
        >
          <SearchBar
            toggleVoiceMode={toggleVoiceMode}
            onMessageSend={onMessageSend}
            onPhoneClick={() =>
              setCallTriggers((prev) => [...prev, Date.now()])
            }
          />
        </div>
      </Col>
    </Row>
  );
}

export default Home;
