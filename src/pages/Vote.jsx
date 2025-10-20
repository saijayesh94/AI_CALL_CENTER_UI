// import React, { useState } from "react";
// import { List, Typography, Layout, Card } from "antd";
// import VoteCard from "../components/VoteCard";
// import VoteDetails from "../components/VoteDetails";
// const { Title, Text } = Typography;
// const { Sider, Content } = Layout;

// // ====== Main Vote Page ======
// function Vote() {
//   const [hoveredId, setHoveredId] = useState(null);
//   // Dummy data
//   const voteData = [
//     {
//       id: "VOTE-2025-001",
//       status: "Active",
//       title: "Community Park Renovation Proposal",
//       description:
//         "Vote on the proposed renovation plan for Central Community Park to improve accessibility...",
//       category: "Community Development",
//       participation: 68,
//       progress: 68,
//     },
//     {
//       id: "VOTE-2025-002",
//       status: "Complete",
//       title: "Waste Management System Upgrade",
//       description:
//         "Voting for implementation of AI-based waste segregation units...",
//       category: "Environment",
//       participation: 92,
//       progress: 100,
//     },
//     {
//       id: "VOTE-2025-003",
//       status: "Upcoming",
//       title: "Smart Streetlight Installation",
//       description:
//         "Proposal to install IoT-based smart streetlights in the downtown area...",
//       category: "Infrastructure",
//       participation: 0,
//       progress: 0,
//     },
//   ];

//   const Votedetails = {
//     status: "Active",
//     priority: "High Priority",
//     category: "Community Development",
//     // organizer: "Neighborhood Council",
//     dateCreated: "2025-09-01T10:00:00Z",
//     endDate: "2025-10-15T18:00:00Z",
//     votes: {
//       yes: { count: 245, percentage: 72 },
//       no: { count: 67, percentage: 20 },
//       abstain: { count: 30, percentage: 9 },
//     },
//     description:
//       "This proposal requests funds and volunteer time to refurbish the community park: new benches, lighting, and planting native trees.",
//     // quorum: 100,
//     // timeline: [
//     //   {
//     //     date: "2025-10-01",
//     //     title: "Public Hearing",
//     //     description: "Public hearing and Q&A session",
//     //   },
//     //   {
//     //     date: "2025-09-15",
//     //     title: "Proposal Published",
//     //     description: "Initial proposal published to community portal",
//     //   },
//     // ],
//     // participants: [
//     //   { initials: "JS", name: "John Smith" },
//     //   { initials: "AR", name: "Asha Rao" },
//     //   { initials: "MK", name: "M. Kumar" },
//     //   { initials: "LP", name: "Lina Patel" },
//     //   { initials: "BT", name: "Ben Thomas" },
//     //   { initials: "SR", name: "S. Reddy" },
//     //   { initials: "VN", name: "V. Nair" },
//     //   { initials: "ZG", name: "Zara Gomez" },
//     //   { initials: "+", name: "More" },
//     // ],
//     comments: [
//       {
//         author: "Asha Rao",
//         text: "Great idea — I support planting more native trees!",
//         timestamp: "2025-09-20T12:30:00Z",
//       },
//       {
//         author: "John Smith",
//         text: "Can we add a bike rack to the plan?",
//         timestamp: "2025-09-21T08:15:00Z",
//       },
//     ],
//   };

//   return (
//     <Layout style={{ height: "100vh" }}>
//       {/* Left Navigation Panel */}
//       <Sider
//         width="45%"
//         style={{
//           // borderRight: "1px solid #e8e8e8",
//           overflowY: "auto",
//           scrollbarWidth: "none", // Firefox
//           msOverflowStyle: "none", // IE/Edge
//           backgroundColor: "#000",
//         }}
//       >
//         <Title level={3} style={{ marginBottom: 24 }}>
//           Active Votes
//         </Title>

//         <List
//           dataSource={voteData}
//           renderItem={(item) => (
//             <List.Item
//               onMouseEnter={() => setHoveredId(item.id)} // hover start
//               onMouseLeave={() => setHoveredId(null)} // hover end
//               onClick={() => console.log(item)}
//               style={{
//                 cursor: "pointer",
//                 background: hoveredId === item.id ? "#1f1f1f" : "transparent",
//                 border: "none",
//                 borderRadius: 12,
//                 padding: 0,
//                 transition: "background 0.3s ease",
//               }}
//             >
//               <VoteCard vote={item} />
//             </List.Item>
//           )}
//         />
//       </Sider>

//       {/* Right Content Area */}
//       <Layout>
//         <Content
//           style={{
//             padding: "32px",
//             paddingTop: "0px",
//             // background: colorBgContainer,
//             overflowY: "auto",
//           }}
//         >
//           <Title level={3} style={{ marginBottom: 16 }}>
//             VOTE_ID
//           </Title>
//           <VoteDetails data={Votedetails} />
//         </Content>
//       </Layout>
//     </Layout>
//   );
// }

// export default Vote;

import React, { useEffect, useState } from "react";
import { List, Typography, Layout, Spin } from "antd";
import VoteCard from "../components/VoteCard";
import VoteDetails from "../components/VoteDetails";
import { fetchVotes, fetchVoteDetails } from "../components/api/api";

const { Title } = Typography;
const { Sider, Content } = Layout;

function Vote() {
  const [votes, setVotes] = useState([]);
  const [loadingVotes, setLoadingVotes] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [selectedVote, setSelectedVote] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [voteId, setVoteId] = useState();

  // Fetch all votes on mount
  useEffect(() => {
    const fetchVoteList = async () => {
      setLoadingVotes(true);
      try {
        const resp = await fetchVotes();
        if (resp?.status === "success") {
          setVotes(resp.votes || []);
          if (resp.votes.length > 0) {
            console.log("resp", resp.votes);
            // Automatically fetch first vote details
            setVoteId(resp.votes[0].id);
            fetchVote(resp.votes[0].id);
          }
        }
      } catch (err) {
        console.error("Error fetching votes:", err);
      } finally {
        setLoadingVotes(false);
      }
    };

    fetchVoteList();
  }, []);

  // Fetch individual vote details
  const fetchVote = async (voteId) => {
    setLoadingDetails(true);
    try {
      const resp = await fetchVoteDetails({ id: voteId });
      if (resp?.status === "success") {
        setSelectedVote(resp.vote);
      }
    } catch (err) {
      console.error("Error fetching vote details:", err);
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleVoteClick = (vote) => {
    setVoteId(vote.id);
    fetchVote(vote.id);
  };

  return (
    <Layout style={{ height: "100vh" }}>
      {/* Left Panel */}
      <Sider
        width="45%"
        style={{
          overflowY: "auto",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          backgroundColor: "#000",
          padding: "16px",
        }}
      >
        <Title level={3} style={{ marginBottom: 24, color: "#fff" }}>
          Active Votes
        </Title>

        {loadingVotes ? (
          <Spin tip="Loading votes..." style={{ color: "#fff" }} />
        ) : (
          <List
            dataSource={votes}
            renderItem={(item) => (
              <List.Item
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleVoteClick(item)}
                style={{
                  cursor: "pointer",
                  background: hoveredId === item.id ? "#1f1f1f" : "transparent",
                  border: "none",
                  borderRadius: 12,
                  padding: 0,
                  transition: "background 0.3s ease",
                  marginBottom: 12,
                }}
              >
                <VoteCard vote={item} />
              </List.Item>
            )}
          />
        )}
      </Sider>

      {/* Right Content */}
      <Layout>
        <Content
          style={{
            padding: "32px",
            paddingTop: "0px",
            overflowY: "auto",
            backgroundColor: "#111",
          }}
        >
          {loadingDetails ? (
            <Spin tip="Loading vote details..." />
          ) : selectedVote ? (
            <>
              <Title level={3} style={{ marginBottom: 16, color: "#fff" }}>
                {voteId}
              </Title>
              <VoteDetails data={selectedVote} id={voteId} />
            </>
          ) : (
            <Spin tip="Select a vote to view details..." />
          )}
        </Content>
      </Layout>
    </Layout>
  );
}

export default Vote;
