import React from "react";
import "./styles.css";
import { Typography } from "antd";

const VoiceUi = ({ isListening, onClick, isProcessing }) => {
  return (
    <div className="voice-ui-container">
      <button
        id="speech"
        className={`btn ${isListening ? "listening" : ""} ${
          isProcessing ? "disabled" : ""
        }`}
        onClick={isProcessing ? undefined : onClick}
        disabled={isProcessing}
      >
        {/* Pulse Ring Animation */}
        {isListening && <div className="pulse-ring"></div>}

        {/* Dynamic Icons */}
        {!isListening ? (
          <i className="fa fa-microphone" aria-hidden="true"></i>
        ) : (
          <div className="stop-icon"></div>
        )}
      </button>

      {/* Dynamic Tooltip */}
      {/* <div className="tooltip">
        <Typography
          level="title-md"
          sx={{
            fontFamily: "Inter, sans-serif !important",
            fontSize: "14px",
            color: "#ffff",
            // lineHeight: '16px',
            // fontWeight: 'Medium'
          }}
        >
          {isProcessing
            ? "Processing..."
            : isListening
            ? "Tap to stop speaking"
            : "Tap to start speaking"}
        </Typography>
      </div> */}
    </div>
  );
};

export default VoiceUi;
