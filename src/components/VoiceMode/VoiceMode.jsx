// import React, { useEffect, useState } from "react";
// import {
//   Typography,
//   Row,
//   Col,
//   Alert,
//   Button,
//   Skeleton,
//   Card,
//   Space,
// } from "antd";
// import SpeechRecognition, {
//   useSpeechRecognition,
// } from "react-speech-recognition";
// import VoiceUi from "../VoiceMode/VoiceUi.jsx";
// import { useNavigate } from "react-router-dom";
// // import { HardedCodeVoice } from "./HardedCodedBase64.js";
// import { CheckCircleOutlined, UserOutlined } from "@ant-design/icons";
// import "./styles.css";

// const { Text } = Typography;

// const VoiceMode = ({ onMessageSend }) => {
//   const [searchMessage, setSearchMessage] = useState("");
//   const [assistantResponse, setAssistantResponse] = useState("");
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [error, setError] = useState(false);
//   const [isDone, setIsDone] = useState(false);
//   const navigate = useNavigate();

//   const {
//     transcript,
//     listening,
//     finalTranscript,
//     resetTranscript,
//     browserSupportsSpeechRecognition,
//   } = useSpeechRecognition();

//   useEffect(() => {
//     onMessageSend("hi");
//   }, []);

//   useEffect(() => {
//     if (finalTranscript && listening && transcript) {
//       setSearchMessage(transcript);
//     }
//   }, [finalTranscript, listening, transcript]);

//   const startListening = () => {
//     if (!isDone) {
//       setSearchMessage("");
//       setAssistantResponse("");
//       resetTranscript();
//       SpeechRecognition.startListening({ continuous: true });
//     }
//   };

//   const stopListening = () => {
//     SpeechRecognition.stopListening();
//     handleSendMessage();
//   };

//   const handleSendMessage = async () => {
//     if (onMessageSend && searchMessage.trim() && !isProcessing) {
//       try {
//         setIsProcessing(true);

//         const updatedResponse = await onMessageSend(searchMessage, true);
//         const { conversation: updatedConversation, voice } = updatedResponse;

//         if (updatedConversation[0].content === "error") {
//           setError(true);
//           setIsProcessing(false);
//           return;
//         }

//         setError(false);

//         const lastAssistantMessage = updatedConversation
//           .filter((msg) => msg.role === "assistant")
//           .pop();

//         setSearchMessage("");

//         if (lastAssistantMessage) {
//           const content = JSON.parse(lastAssistantMessage.content);
//           const latestResponse = content?.response;

//           const streamText = (text) => {
//             const words = text.split(" ");
//             let currentText = "";
//             words.forEach((word, index) => {
//               setTimeout(() => {
//                 currentText += ` ${word}`;
//                 setAssistantResponse(currentText.trim());
//               }, index * 200);
//             });
//           };

//           const playAudioAndHandleResponse = async (voice, latestResponse) => {
//             try {
//               const base64 = voice;
//               const binaryString = atob(base64);
//               const binaryArray = new Uint8Array(binaryString.length);

//               for (let i = 0; i < binaryString.length; i++) {
//                 binaryArray[i] = binaryString.charCodeAt(i);
//               }

//               const audioBlob = new Blob([binaryArray], { type: "audio/mpeg" });
//               const audioUrl = URL.createObjectURL(audioBlob);
//               const audio = new Audio(audioUrl);

//               audio.onended = () => {
//                 if (latestResponse === "none") {
//                   // setAssistantResponse("offer");
//                   setIsDone(true);
//                 }
//                 setSearchMessage("");
//               };

//               audio.play();

//               if (latestResponse !== "none") {
//                 streamText(latestResponse);
//               } else {
//                 const fallbackText =
//                   "Yay! Your offer is ready. We’ll send this to you on your email as well.";
//                 // setAssistantResponse("offer");
//                 setIsDone(true);
//                 streamText(fallbackText);
//               }
//             } catch (err) {
//               console.error("Error playing audio:", err);
//               startListening();
//             }
//           };

//           if (voice && voice !== "error") {
//             if (latestResponse !== "none") {
//               playAudioAndHandleResponse(voice, latestResponse);
//             }
//             // else {
//             //   playAudioAndHandleResponse(HardedCodeVoice, latestResponse);
//             // }
//           }
//         }
//         setIsProcessing(false);
//       } catch (error) {
//         console.error("Error sending message:", error);
//         setIsProcessing(false);
//       }
//     }
//   };

//   if (!browserSupportsSpeechRecognition) {
//     return (
//       <Row
//         justify="center"
//         align="middle"
//         style={{ height: "100vh", textAlign: "center" }}
//       >
//         <Text type="danger">
//           Speech recognition is not supported in this browser.
//         </Text>
//       </Row>
//     );
//   }

//   const renderResponse = () => {
//     if (isProcessing) {
//       return (
//         <div style={{ padding: "20px", textAlign: "center" }}>
//           <Skeleton active paragraph={{ rows: 2 }} />
//         </div>
//       );
//     }

//     if (assistantResponse) {
//       return (
//         <div
//           style={{
//             background: "#fff",
//             padding: "10px 16px",
//             borderRadius: "8px",
//             boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
//             display: "inline-flex",
//             alignItems: "center",
//             gap: "8px",
//             fontSize: "14px",
//             margin: "0 auto",
//           }}
//         >
//           <img
//             src="/auto_awesome.svg"
//             alt="AI Icon"
//             style={{ width: 30, height: 30 }}
//           />
//           <Text>{assistantResponse}</Text>
//         </div>
//       );
//     }

//     return null;
//   };

//   return (
//     <Row
//       justify="center"
//       align="middle"
//       // style={{
//       //   height: "100vh",
//       //   // backgroundColor: "#F7F9FC",
//       //   flexDirection: "column",
//       // }}
//     >
//       {error && (
//         <Alert
//           message="An error occurred. Please try again later."
//           type="error"
//           showIcon
//           style={{ width: "80%", marginBottom: "10px" }}
//         />
//       )}

//       <div
//         style={{
//           position: "absolute",
//           top: "50%",
//           left: "50%",
//           transform: "translate(-50%, -50%)",
//           textAlign: "center",
//           width: "100%",
//         }}
//       >
//         {listening && !isDone && transcript && (
//           <div
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: "8px",
//               background: "#2160EB",
//               color: "#fff",
//               padding: "10px 14px",
//               borderRadius: "8px",
//               fontSize: "14px",
//               boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
//               marginBottom: "12px",
//             }}
//           >
//             <UserOutlined />
//             <span>{transcript}</span>
//           </div>
//         )}

//         {renderResponse()}
//       </div>

//       <div style={{ position: "absolute", bottom: 20, textAlign: "center" }}>
//         <VoiceUi
//           isListening={listening}
//           onClick={listening ? stopListening : startListening}
//           isProcessing={isProcessing}
//         />
//       </div>
//     </Row>
//   );
// };

// export default VoiceMode;

//
//
//
//
//

// import React, { useEffect, useState, useRef } from "react";
// import { Typography, Row, Col, Alert, Skeleton } from "antd";
// import SpeechRecognition, {
//   useSpeechRecognition,
// } from "react-speech-recognition";
// import VoiceUi from "../VoiceMode/VoiceUi.jsx";
// import { UserOutlined } from "@ant-design/icons";
// import "./styles.css";

// const { Text } = Typography;

// const VoiceMode = ({ onMessageSend }) => {
//   const [searchMessage, setSearchMessage] = useState("");
//   const [assistantResponse, setAssistantResponse] = useState("");
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [error, setError] = useState(false);
//   const [isDone, setIsDone] = useState(false);
//   const hasGreeted = useRef(false);
//   const listenRestartTimeout = useRef(null);

//   const {
//     transcript,
//     listening,
//     finalTranscript,
//     resetTranscript,
//     browserSupportsSpeechRecognition,
//   } = useSpeechRecognition();

//   // 🔁 Restart listening automatically if it stops unexpectedly
//   useEffect(() => {
//     if (!listening && !isProcessing && !isDone) {
//       clearTimeout(listenRestartTimeout.current);
//       listenRestartTimeout.current = setTimeout(() => {
//         startListening();
//       }, 1000);
//     }
//     return () => clearTimeout(listenRestartTimeout.current);
//   }, [listening, isProcessing, isDone]);

//   // 🧠 Auto send “hi” when component mounts
//   useEffect(() => {
//     if (!hasGreeted.current) {
//       hasGreeted.current = true;
//       handleSendMessage("hi");
//     }
//   }, []);

//   // 🎙️ When transcript finalizes, auto send
//   useEffect(() => {
//     if (finalTranscript && !isProcessing && !isDone) {
//       SpeechRecognition.stopListening();
//       handleSendMessage(finalTranscript);
//       resetTranscript();
//     }
//   }, [finalTranscript]);

//   // 🔊 Start speech recognition
//   const startListening = () => {
//     setSearchMessage("");
//     setAssistantResponse("");
//     resetTranscript();
//     SpeechRecognition.startListening({ continuous: false, language: "en-IN" });
//   };

//   // 🧩 Send message handler
//   const handleSendMessage = async (message) => {
//     console.log("calling chat api");
//     const msg = message || searchMessage; // use parameter if provided
//     if (!msg.trim() || isProcessing) return;
//     if (onMessageSend) {
//       console.log("calling chat api 2");
//       try {
//         setIsProcessing(true);

//         const updatedResponse = await onMessageSend(msg, true);
//         setIsProcessing(false);
//         const { conversation: updatedConversation, voice } = updatedResponse;

//         if (
//           !updatedConversation ||
//           updatedConversation[0].content === "error"
//         ) {
//           setError(true);
//           setIsProcessing(false);
//           return;
//         }

//         setError(false);

//         const lastAssistantMessage = updatedConversation
//           .filter((msg) => msg.role === "assistant")
//           .pop();

//         if (lastAssistantMessage) {
//           const content = JSON.parse(lastAssistantMessage.content);
//           const latestResponse = content?.response;

//           // ✍️ Animate text streaming
//           const streamText = (text) => {
//             const words = text.split(" ");
//             let currentText = "";
//             words.forEach((word, index) => {
//               setTimeout(() => {
//                 currentText += ` ${word}`;
//                 setAssistantResponse(currentText.trim());
//               }, index * 200);
//             });
//           };

//           // 🎧 Play TTS audio + restart listening after end
//           const playAudioAndHandleResponse = async (voice, latestResponse) => {
//             try {
//               SpeechRecognition.abortListening();
//               const base64 = voice;
//               const binaryString = atob(base64);
//               const binaryArray = new Uint8Array(binaryString.length);
//               for (let i = 0; i < binaryString.length; i++) {
//                 binaryArray[i] = binaryString.charCodeAt(i);
//               }

//               const audioBlob = new Blob([binaryArray], { type: "audio/mpeg" });
//               const audioUrl = URL.createObjectURL(audioBlob);
//               const audio = new Audio(audioUrl);

//               audio.onended = () => {
//                 setIsProcessing(false);
//                 setIsDone(false);
//                 startListening(); // 👂 Restart listening after assistant finishes speaking
//               };

//               audio.play();

//               if (latestResponse !== "none") {
//                 streamText(latestResponse);
//               } else {
//                 const fallback =
//                   "Thank you for using BBMP Citizen Assist. Your issue has been submitted successfully.";
//                 streamText(fallback);
//               }
//             } catch (err) {
//               console.error("Error playing audio:", err);
//               setIsProcessing(false);
//               startListening();
//             }
//           };

//           if (voice && voice !== "error") {
//             playAudioAndHandleResponse(voice, latestResponse);
//           }
//         }
//       } catch (error) {
//         console.error("Error sending message:", error);
//         setIsProcessing(false);
//       }
//     } else {
//       console.log("calling chat api 3");
//     }
//   };

//   if (!browserSupportsSpeechRecognition) {
//     return (
//       <Row justify="center" align="middle" style={{ height: "100vh" }}>
//         <Text type="danger">
//           Speech recognition is not supported in this browser.
//         </Text>
//       </Row>
//     );
//   }

//   return (
//     <Row
//       justify="center"
//       align="middle"
//       style={{
//         height: "100vh",
//         flexDirection: "column",
//         textAlign: "center",
//         position: "relative",
//       }}
//     >
//       {/* ⚠️ Error Display */}
//       {error && (
//         <Alert
//           message="An error occurred. Please try again later."
//           type="error"
//           showIcon
//           style={{ width: "80%", marginBottom: "10px" }}
//         />
//       )}

//       {/* 🎤 Mic Button at the top */}
//       <div style={{ marginBottom: "40px" }}>
//         <VoiceUi
//           isListening={listening}
//           onClick={() => {}}
//           isProcessing={isProcessing}
//         />
//         {isProcessing && (
//           <Text style={{ display: "block", marginTop: "8px" }}>
//             Processing...
//           </Text>
//         )}
//       </div>

//       {/* 🧑‍💬 User Transcript */}
//       {listening && transcript && (
//         <div
//           style={{
//             display: "inline-flex",
//             alignItems: "center",
//             gap: "8px",
//             background: "#2160EB",
//             color: "#fff",
//             padding: "10px 16px",
//             borderRadius: "8px",
//             fontSize: "15px",
//             boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
//             marginBottom: "14px",
//             maxWidth: "80%",
//           }}
//         >
//           <UserOutlined />
//           <span>{transcript}</span>
//         </div>
//       )}

//       {/* 🤖 Assistant Response */}
//       {isProcessing ? (
//         <div style={{ padding: "20px" }}>
//           <Skeleton active paragraph={{ rows: 2 }} />
//         </div>
//       ) : assistantResponse ? (
//         <div
//           style={{
//             background: "#2160EB",
//             padding: "10px 16px",
//             color: "#fff",
//             borderRadius: "8px",
//             boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
//             display: "inline-flex",
//             alignItems: "center",
//             gap: "8px",
//             fontSize: "15px",
//             maxWidth: "80%",
//           }}
//         >
//           <img
//             src="/auto_awesome.svg"
//             alt="AI Icon"
//             style={{ width: 28, height: 28 }}
//           />
//           <Text>{assistantResponse}</Text>
//         </div>
//       ) : null}
//     </Row>
//   );
// };

// export default VoiceMode;

import React, { useEffect, useState, useRef } from "react";
import { Typography, Row, Col, Alert, Skeleton } from "antd";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import VoiceUi from "../VoiceMode/VoiceUi.jsx";
import { UserOutlined } from "@ant-design/icons";
import "./styles.css";

const { Text } = Typography;

const VoiceMode = ({ onMessageSend }) => {
  const [searchMessage, setSearchMessage] = useState("");
  const [assistantResponse, setAssistantResponse] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false); // 🆕 Track audio playback
  const hasGreeted = useRef(false);
  const listenRestartTimeout = useRef(null);

  const {
    transcript,
    listening,
    finalTranscript,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  // 🔁 Restart listening automatically if it stops unexpectedly
  useEffect(() => {
    // 🆕 Don't restart if processing or playing audio
    if (!listening && !isProcessing && !isDone && !isPlayingAudio) {
      clearTimeout(listenRestartTimeout.current);
      listenRestartTimeout.current = setTimeout(() => {
        startListening();
      }, 1000);
    }
    return () => clearTimeout(listenRestartTimeout.current);
  }, [listening, isProcessing, isDone, isPlayingAudio]);

  // 🧠 Auto send "hi" when component mounts
  useEffect(() => {
    if (!hasGreeted.current) {
      hasGreeted.current = true;
      handleSendMessage("hi");
    }
  }, []);

  // 🎙️ When transcript finalizes, auto send
  useEffect(() => {
    if (finalTranscript && !isProcessing && !isDone && !isPlayingAudio) {
      SpeechRecognition.stopListening();
      handleSendMessage(finalTranscript);
      resetTranscript();
    }
  }, [finalTranscript]);

  // 🔊 Start speech recognition
  const startListening = () => {
    // 🆕 Don't start if audio is playing
    if (isPlayingAudio || isProcessing) {
      return;
    }
    setSearchMessage("");
    setAssistantResponse("");
    resetTranscript();
    SpeechRecognition.startListening({ continuous: false, language: "en-IN" });
  };

  // 🧩 Send message handler
  const handleSendMessage = async (message) => {
    console.log("calling chat api");
    const msg = message || searchMessage;
    if (!msg.trim() || isProcessing) return;

    // 🆕 STOP listening immediately before processing
    SpeechRecognition.stopListening();
    SpeechRecognition.abortListening();

    if (onMessageSend) {
      console.log("calling chat api 2");
      try {
        setIsProcessing(true);

        const updatedResponse = await onMessageSend(msg, true);
        setIsProcessing(false);
        const { conversation: updatedConversation, voice } = updatedResponse;

        if (
          !updatedConversation ||
          updatedConversation[0].content === "error"
        ) {
          setError(true);
          setIsProcessing(false);
          return;
        }

        setError(false);

        const lastAssistantMessage = updatedConversation
          .filter((msg) => msg.role === "assistant")
          .pop();

        if (lastAssistantMessage) {
          const content = JSON.parse(lastAssistantMessage.content);
          const latestResponse = content?.response;

          // ✍️ Animate text streaming
          const streamText = (text) => {
            const words = text.split(" ");
            let currentText = "";
            words.forEach((word, index) => {
              setTimeout(() => {
                currentText += ` ${word}`;
                setAssistantResponse(currentText.trim());
              }, index * 200);
            });
          };

          // 🎧 Play TTS audio + restart listening after end
          const playAudioAndHandleResponse = async (voice, latestResponse) => {
            try {
              // 🆕 Set audio playing flag
              setIsPlayingAudio(true);

              // 🆕 Ensure mic is completely stopped
              SpeechRecognition.stopListening();
              SpeechRecognition.abortListening();

              const base64 = voice;
              const binaryString = atob(base64);
              const binaryArray = new Uint8Array(binaryString.length);
              for (let i = 0; i < binaryString.length; i++) {
                binaryArray[i] = binaryString.charCodeAt(i);
              }

              const audioBlob = new Blob([binaryArray], { type: "audio/mpeg" });
              const audioUrl = URL.createObjectURL(audioBlob);
              const audio = new Audio(audioUrl);

              audio.onended = () => {
                console.log("Audio playback ended");
                // 🆕 Add delay before restarting mic to avoid echo
                setTimeout(() => {
                  setIsPlayingAudio(false);
                  setIsProcessing(false);
                  setIsDone(false);
                  startListening(); // 👂 Restart listening after delay
                }, 500); // 500ms delay to prevent echo pickup
              };

              // 🆕 Handle audio errors
              audio.onerror = (err) => {
                console.error("Audio playback error:", err);
                setIsPlayingAudio(false);
                setIsProcessing(false);
                setTimeout(() => startListening(), 500);
              };

              audio.play();

              if (latestResponse !== "none") {
                streamText(latestResponse);
              } else {
                const fallback =
                  "Thank you for using BBMP Citizen Assist. Your issue has been submitted successfully.";
                streamText(fallback);
              }
            } catch (err) {
              console.error("Error playing audio:", err);
              setIsPlayingAudio(false);
              setIsProcessing(false);
              setTimeout(() => startListening(), 500);
            }
          };

          if (voice && voice !== "error") {
            playAudioAndHandleResponse(voice, latestResponse);
          }
        }
      } catch (error) {
        console.error("Error sending message:", error);
        setIsProcessing(false);
        setIsPlayingAudio(false);
      }
    } else {
      console.log("calling chat api 3");
    }
  };

  if (!browserSupportsSpeechRecognition) {
    return (
      <Row justify="center" align="middle" style={{ height: "100vh" }}>
        <Text type="danger">
          Speech recognition is not supported in this browser.
        </Text>
      </Row>
    );
  }

  return (
    <Row
      justify="center"
      align="middle"
      style={{
        height: "100vh",
        flexDirection: "column",
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* ⚠️ Error Display */}
      {error && (
        <Alert
          message="An error occurred. Please try again later."
          type="error"
          showIcon
          style={{ width: "80%", marginBottom: "10px" }}
        />
      )}

      {/* 🎤 Mic Button at the top */}
      <div style={{ marginBottom: "40px" }}>
        <VoiceUi
          isListening={listening}
          onClick={() => {}}
          isProcessing={isProcessing || isPlayingAudio}
        />
        {(isProcessing || isPlayingAudio) && (
          <Text style={{ display: "block", marginTop: "8px" }}>
            {isPlayingAudio ? "Playing..." : "Processing..."}
          </Text>
        )}
      </div>

      {/* 🧑‍💬 User Transcript */}
      {listening && transcript && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "#2160EB",
            color: "#fff",
            padding: "10px 16px",
            borderRadius: "8px",
            fontSize: "15px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            marginBottom: "14px",
            maxWidth: "80%",
          }}
        >
          <UserOutlined />
          <span>{transcript}</span>
        </div>
      )}

      {/* 🤖 Assistant Response */}
      {isProcessing ? (
        <div style={{ padding: "20px" }}>
          <Skeleton active paragraph={{ rows: 2 }} />
        </div>
      ) : assistantResponse ? (
        <div
          style={{
            background: "#2160EB",
            padding: "10px 16px",
            color: "#fff",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "15px",
            maxWidth: "80%",
          }}
        >
          <img
            src="/auto_awesome.svg"
            alt="AI Icon"
            style={{ width: 28, height: 28 }}
          />
          <Text>{assistantResponse}</Text>
        </div>
      ) : null}
    </Row>
  );
};

export default VoiceMode;
