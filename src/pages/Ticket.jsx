// import React from "react";
// import { Tabs } from "antd";
// import TicketList from "../components/TicketList";

// const items = [
//   {
//     key: "1",
//     label: "My Tickets",
//     children: <TicketList />,
//   },
//   {
//     key: "2",
//     label: "Community Feed",
//     children: <TicketList />,
//   },
// ];

// const onChange = (key) => {
//   console.log(key);
// };

// function Ticket() {
//   return <Tabs defaultActiveKey="1" items={items} onChange={onChange} />;
// }

// export default Ticket;

import React from "react";
import { Tabs } from "antd";
import TicketList from "../components/TicketList";

const Ticket = () => {
  const items = [
    {
      key: "1",
      label: "My Tickets",
      children: <TicketList type="my" />,
    },
    {
      key: "2",
      label: "Community Feed",
      children: <TicketList type="community" />,
    },
  ];

  return <Tabs defaultActiveKey="1" items={items} />;
};

export default Ticket;
