import React, { useState } from "react";
import { Button, Space, Card } from "antd";
import {
  AudioMutedOutlined,
  AudioOutlined,
  PhoneOutlined,
  UserAddOutlined,
} from "@ant-design/icons";

const CallComponent = () => {
  const [isMuted, setIsMuted] = useState(false);

  const handleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleEndCall = () => {
    console.log("Call ended");
  };

  const handleAddAgents = () => {
    console.log("Add agents clicked");
  };

  return (
    <div
      style={{
        // padding: "24px",
        width: "430px",
        // margin: "0 auto",
        height: "300px",
        backgroundColor: "#0a0a0a",
      }}
    >
      <Card
        style={{
          borderRadius: "16px",
          border: "3px solid #333",
          boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
          backgroundColor: "#1a1a1a",
        }}
        // bodyStyle={{ padding: "24px" }}
      >
        {/* Video Panels Container */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            marginBottom: "20px",
          }}
        >
          {/* User Panel */}
          <Card
            style={{
              height: "170px",
              border: "2px solid #333",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#0f0f0f",
            }}
            bodyStyle={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontSize: "20px",
                fontWeight: "500",
                color: "#e0e0e0",
              }}
            >
              user
            </div>
          </Card>

          {/* AI Panel */}
          <Card
            style={{
              height: "170px",
              border: "2px solid #333",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#0f0f0f",
            }}
            bodyStyle={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontSize: "20px",
                fontWeight: "500",
                color: "#e0e0e0",
              }}
            >
              AI
            </div>
          </Card>
        </div>

        {/* Control Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            paddingTop: "8px",
          }}
        >
          <Button
            size="large"
            icon={isMuted ? <AudioMutedOutlined /> : <AudioOutlined />}
            onClick={handleMute}
            style={{
              minWidth: "120px",
              height: "44px",
              fontSize: "15px",
              fontWeight: "500",
            }}
          >
            {isMuted ? "unmute" : "mute"}
          </Button>

          <Button
            size="large"
            danger
            icon={<PhoneOutlined rotate={135} />}
            onClick={handleEndCall}
            style={{
              minWidth: "120px",
              height: "44px",
              fontSize: "15px",
              fontWeight: "500",
            }}
          >
            end call
          </Button>

          <Button
            size="large"
            icon={<UserAddOutlined />}
            onClick={handleAddAgents}
            style={{
              minWidth: "140px",
              height: "44px",
              fontSize: "15px",
              fontWeight: "500",
            }}
          >
            add agents
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default CallComponent;
