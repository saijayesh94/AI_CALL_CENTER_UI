import React, { useState, useEffect, useRef } from "react";
import { Input, Button, Tooltip, Space } from "antd";
import { SendOutlined, AudioOutlined, PhoneOutlined } from "@ant-design/icons";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

const { TextArea } = Input;

const SearchBar = ({ toggleVoiceMode, onMessageSend }) => {
  const [searchMessage, setSearchMessage] = useState("");
  const [searchEnable, setSearchEnable] = useState(false);
  const [messageCount, setMessageCount] = useState(0);
  const [isVoiceInput, setIsVoiceInput] = useState(true);

  const {
    transcript,
    listening,
    finalTranscript,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  const inputRef = useRef(null);

  useEffect(() => {
    if (listening && transcript) {
      setSearchMessage(transcript);
      setSearchEnable(true);
      if (inputRef.current) {
        const textarea = inputRef.current.resizableTextArea?.textArea;
        if (textarea) {
          textarea.focus();
          textarea.selectionStart = transcript.length;
          textarea.selectionEnd = transcript.length;
          textarea.scrollTop = textarea.scrollHeight;
        }
      }
    }
  }, [transcript]);

  // useEffect(() => {
  //   if (finalTranscript) {
  //     SpeechRecognition.stopListening();
  //     resetTranscript();
  //     // setSearchMessage("");
  //   }
  // }, [finalTranscript]);

  const onSend = () => {
    if (searchMessage.trim().length > 0) {
      console.log("Message Sent:", searchMessage);
      onMessageSend(searchMessage);
      setSearchEnable(false);
      setSearchMessage("");
      setMessageCount((prev) => prev + 1);
    } else {
      setSearchEnable(false);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSend();
    }
  };

  const handleAudioClick = () => {
    if (isVoiceInput) {
      setIsVoiceInput(false);
      SpeechRecognition.startListening({ continuous: true });
    } else {
      setIsVoiceInput(true);
      SpeechRecognition.stopListening();
    }
  };

  const suffix = (
    <Space size="middle" align="center">
      {browserSupportsSpeechRecognition && (
        <Tooltip
          title={
            isVoiceInput ? "Tap to Start Listening" : "Tap to Stop Listening"
          }
          placement="top"
        >
          <Button
            type="text"
            onClick={handleAudioClick}
            style={{
              backgroundColor: listening ? "red" : undefined,
              color: listening ? "white" : undefined,
            }}
            icon={<AudioOutlined />}
          />
        </Tooltip>
      )}

      <Button
        type="text"
        onClick={onSend}
        style={{
          backgroundColor: searchEnable ? "#2160EB" : "#F2F4F7",
          color: searchEnable ? "white" : "#8C93A1",
        }}
        icon={<SendOutlined />}
      />
    </Space>
  );

  const handlePhoneClicked = () => {
    toggleVoiceMode();
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <TextArea
        rows={4}
        placeholder={
          messageCount === 0
            ? "Say Hello to start conversation"
            : "Enter Message"
        }
        ref={inputRef}
        value={searchMessage}
        onChange={(e) => {
          setSearchMessage(e.target.value);
          setSearchEnable(e.target.value.length > 0);
        }}
        onKeyDown={handleKeyPress}
        style={{
          borderRadius: "12px",
          padding: "10px 60px 10px 20px", // leave space for buttons on right
          fontFamily: "Inter, sans-serif",
          fontSize: "14px",
          lineHeight: "16px",
          width: "100%",
        }}
      />

      <div
        style={{
          position: "absolute",
          right: "10px",
          bottom: "10px",
          display: "flex",
          gap: "8px",
          backgroundColor: "transparent",
        }}
      >
        {/* {browserSupportsSpeechRecognition && (
          <Tooltip
            title={
              isVoiceInput ? "Tap to Start Listening" : "Tap to Stop Listening"
            }
            placement="top"
            style={{ backgroundColor: "transparent" }}
          >
            <Button
              type="text"
              onClick={handleAudioClick}
              style={{
                backgroundColor: listening ? "red" : undefined,
                color: listening ? "white" : undefined,
              }}
              icon={
                <AudioOutlined style={{ backgroundColor: "transparent" }} />
              }
            />
          </Tooltip>
        )} */}
        <Button
          // type="text"
          onClick={handlePhoneClicked}
          // disabled={!searchEnable}
          icon={<PhoneOutlined />}
        />
        <Button
          // type="text"
          onClick={onSend}
          disabled={!searchEnable}
          icon={<SendOutlined />}
        />
      </div>
    </div>
  );
};

export default SearchBar;
