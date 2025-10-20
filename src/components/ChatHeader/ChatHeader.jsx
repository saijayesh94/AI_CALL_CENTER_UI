import React from "react";
// import { Grid, Avatar, Typography, Divider } from "@mui/joy";
// import logo from "../../logo.svg";
import { Row, Col, Typography, Divider } from "antd";
const { Title, Text, Paragraph } = Typography;

function ChatHeader() {
  return (
    // <Grid container direction="column" alignItems="center" sx={{ width: '90%' }}>
    <>
      {/* <Grid>
        <Avatar
          size="lg"
          variant="outlined"
          sx={{
            width: "var(--Avatar-size, 3rem)",
            height: "var(--Avatar-size, 3rem)",
            marginBottom: "24px",
            borderRadius: "8px",
            backgroundColor: "transparent",
            "& img": {
              objectFit: "contain",
              backgroundColor: "white",
            },
          }}
          src={logo}
        />
      </Grid> */}
      <Row justify="center" align="middle" gutter={0}>
        <Col>
          <Title
            level={5}
            style={{
              marginBottom: "5px",
              fontFamily: "Inter, sans-serif !important",
              fontSize: "14px",
              fontWeight: "bold",
              color: "white",
            }}
          >
            Fraction Labs
          </Title>
        </Col>
      </Row>
      <Row justify="center" align="middle" gutter={0}>
        <Col>
          <Paragraph
            style={{
              fontFamily: "Inter, sans-serif !important",
              fontSize: "14px",
              color: "#8C93A1",
            }}
          >
            Solve your Problems with AI
          </Paragraph>
        </Col>
      </Row>

      <Divider
        style={{
          marginY: "24px",
          marginBottom: "24px",
        }}
      >
        {/* <Chip
          sx={{
            fontFamily: 'Inter, sans-serif !important',
            fontSize: '11px',
          }}
        >
          Today
        </Chip> */}
      </Divider>
    </>
    // </Grid>
  );
}

export default ChatHeader;
