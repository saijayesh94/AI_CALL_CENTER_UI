// import React from "react";
// // import { Grid, Tooltip, IconButton } from "@mui/material";
// import { Row, Col, Tooltip, Button } from "antd";
// import { CloseOutlined } from "@ant-design/icons";
// // import CloseIcon from "@mui/icons-material/Close";
// import VoiceMode from "../components/VoiceMode/VoiceMode";

// function VoiceModeOverlay({ toggleVoiceMode, onMessageSend }) {
//   // return (
//   //   <Row
//   //   // container
//   //   // sx={{
//   //   //   position: "absolute",
//   //   //   top: 0,
//   //   //   left: 0,
//   //   //   width: "100%",
//   //   //   height: "100%",
//   //   //   zIndex: 10000,
//   //   //   backgroundColor: "#F7F9FC",
//   //   // }}
//   //   >
//   //     <Col
//   //     // container
//   //     // justifyContent="flex-end"
//   //     // sx={{
//   //     //   padding: "16px",
//   //     //   position: "absolute",
//   //     //   top: 0,
//   //     //   right: 0,
//   //     //   width: "100%",
//   //     // }}
//   //     >
//   //       <Tooltip title="Back to Text Chat" placement="bottom">
//   //         {/* <Fab color="secondary" aria-label="back to text" onClick={toggleVoiceMode}>
//   //           <CloseOutlined />
//   //         </Fab> */}
//   //         <Button onClick={toggleVoiceMode}>
//   //           <CloseOutlined />
//   //         </Button>
//   //       </Tooltip>
//   //     </Col>

//   //     <VoiceMode onMessageSend={onMessageSend} />
//   //   </Row>
//   // );

//   return (
//     <Row>
//       <Col offset={20}>
//         <Tooltip title="Back to Text Chat" placement="bottom">
//           {/* <Fab color="secondary" aria-label="back to text" onClick={toggleVoiceMode}>
//             <CloseOutlined />
//           </Fab> */}
//           <Button onClick={toggleVoiceMode}>
//             <CloseOutlined />
//           </Button>
//         </Tooltip>
//       </Col>
//       <Col offset={10}>
//         <VoiceMode onMessageSend={onMessageSend} />
//       </Col>
//     </Row>
//   );
// }

// export default VoiceModeOverlay;

import React from "react";
import { Row, Col, Tooltip, Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import VoiceMode from "../components/VoiceMode/VoiceMode";

function VoiceModeOverlay({ toggleVoiceMode, onMessageSend }) {
  return (
    <Row
      justify="center"
      align="middle"
      style={{
        height: "100vh",
        // backgroundColor: "",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Close Button (Top Right Corner) */}
      <Button
        type="text"
        shape="circle"
        icon={<CloseOutlined />}
        onClick={toggleVoiceMode}
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          zIndex: 10,
          fontSize: "16px",
        }}
      />

      {/* Centered Voice Mode */}
      <Col xs={22} sm={18} md={12} lg={10} xl={8}>
        <VoiceMode onMessageSend={onMessageSend} />
      </Col>
    </Row>
  );
}

export default VoiceModeOverlay;
