// import React from "react";
// import { Table, Tag } from "antd";
// import { useNavigate } from "react-router-dom";

// const TicketList = () => {
//   const navigate = useNavigate();

//   const dataSource = [
//     {
//       key: "1",
//       ticketid: "T001",
//       name: "Login Issue",
//       description:
//         "Unable to login into the system with correct credentials. The error message says invalid user.",
//       status: "active",
//     },
//     {
//       key: "2",
//       ticketid: "T002",
//       name: "Payment Failed",
//       description:
//         "Payment process fails at the final step after card details are entered.",
//       status: "pending",
//     },
//     {
//       key: "3",
//       ticketid: "T003",
//       name: "Feature Request",
//       description:
//         "Requesting a new feature that allows exporting data in CSV format for analytics.",
//       status: "completed",
//     },
//     {
//       key: "4",
//       ticketid: "T004",
//       name: "UI Bug in Dashboard",
//       description:
//         "Dashboard cards are misaligned when resizing the browser window.",
//       status: "rejected",
//     },
//   ];

//   const getStatusTag = (status) => {
//     let color = "";
//     switch (status) {
//       case "active":
//         color = "green";
//         break;
//       case "pending":
//         color = "orange";
//         break;
//       case "completed":
//         color = "blue";
//         break;
//       case "rejected":
//         color = "red";
//         break;
//       default:
//         color = "gray";
//     }
//     return <Tag color={color}>{status.toUpperCase()}</Tag>;
//   };

//   const columns = [
//     {
//       title: "Ticket ID",
//       dataIndex: "ticketid",
//       key: "ticketid",
//     },
//     {
//       title: "Ticket Name",
//       dataIndex: "name",
//       key: "name",
//     },
//     {
//       title: "Description",
//       dataIndex: "description",
//       key: "description",
//       render: (text) =>
//         text.length > 50 ? text.substring(0, 50) + "..." : text,
//     },
//     {
//       title: "Status",
//       dataIndex: "status",
//       key: "status",
//       render: (status) => getStatusTag(status),
//     },
//   ];

//   const onRowClick = (record) => {
//     navigate(`/ticketdetails/${record.ticketid}`, {
//       state: { ticket: record },
//     });
//   };

//   return (
//     <Table
//       dataSource={dataSource}
//       columns={columns}
//       pagination={false}
//       onRow={(record) => ({
//         onClick: () => onRowClick(record),
//         style: { cursor: "pointer" },
//       })}
//     />
//   );
// };

// export default TicketList;

import React, { useEffect, useState } from "react";
import { Table, Tag, Spin } from "antd";
import { useNavigate } from "react-router-dom";
import { fetchTickets } from "../components/api/api";

const TicketList = ({ type }) => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTickets = async () => {
      setLoading(true);
      const { myTickets, communityTickets } = await fetchTickets();
      setTickets(type === "my" ? myTickets : communityTickets);
      setLoading(false);
    };
    loadTickets();
  }, [type]);

  const getStatusTag = (status) => {
    const colors = {
      active: "green",
      pending: "orange",
      completed: "blue",
      rejected: "red",
    };
    return <Tag color={colors[status] || "gray"}>{status.toUpperCase()}</Tag>;
  };

  const columns = [
    { title: "Ticket ID", dataIndex: "id", key: "id" },
    { title: "Ticket Name", dataIndex: "title", key: "title" },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      render: (text) =>
        text.length > 50 ? text.substring(0, 50) + "..." : text,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: getStatusTag,
    },
  ];

  const onRowClick = (record) => {
    navigate(`/ticketdetails/${record.ticketid}`, {
      state: { ticket: record },
    });
  };

  return loading ? (
    <Spin tip="Loading tickets..." />
  ) : (
    <Table
      dataSource={tickets}
      columns={columns}
      pagination={false}
      rowKey="ticketid"
      onRow={(record) => ({
        onClick: () => onRowClick(record),
        style: { cursor: "pointer" },
      })}
    />
  );
};

export default TicketList;
