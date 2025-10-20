import React from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { Card, Button, Tag } from "antd";

const TicketDetails = () => {
  const { ticketid } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const ticket = state?.ticket;

  const getStatusTag = (status) => {
    let color = "";
    switch (status) {
      case "active":
        color = "green";
        break;
      case "pending":
        color = "orange";
        break;
      case "completed":
        color = "blue";
        break;
      case "rejected":
        color = "red";
        break;
      default:
        color = "gray";
    }
    return <Tag color={color}>{status.toUpperCase()}</Tag>;
  };

  if (!ticket) {
    return (
      <Card>
        <p>No ticket details found for ID: {ticketid}</p>
        <Button type="primary" onClick={() => navigate(-1)}>
          Back
        </Button>
      </Card>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <Card
        style={{ backgroundColor: "#000" }}
        title={`Ticket ID: ${ticket.id}`}
        bordered
      >
        <p>
          <strong>Name:</strong> {ticket.title}
        </p>
        <p>
          <strong>Description:</strong> {ticket.description}
        </p>
        <p>
          <strong>Status:</strong> {getStatusTag(ticket.status)}
        </p>
        <Button onClick={() => navigate("/ticket")}>Back to List</Button>
      </Card>
    </div>
  );
};

export default TicketDetails;
