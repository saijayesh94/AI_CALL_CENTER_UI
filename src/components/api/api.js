import axios from 'axios';
import axiosInstance from './axiosInstance';
import { data } from 'react-router-dom';

export async function GenerateOtp(payload) {
  try {
    let data = JSON.stringify(payload);
    const response = await axiosInstance.post("/otp", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error in GenerateOtp:", error);
    throw error;
  }
}

export async function ValidateOtp(payload) {
  try {
    let data = JSON.stringify(payload);
    const response = await axiosInstance.post("/otp/validate", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error in ValidateOtp:", error);
    throw error;
  }
}

export async function chatAPI(payload) {
  try {
    let data = JSON.stringify(payload);
    const response = await axiosInstance.post('/chat', data, {
        headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error in chatAPI:", error);
    throw error;
  }
}

const API_BASE = "http://localhost:3000"; 

export async function fetchVotes() {
  try {
    const response = await axios.get(`${API_BASE}/votes`);
    // Map votes to include human-readable ID like VOTE-12
    return response.data
  } catch (error) {
    console.error("Fetch votes error:", error);
    throw error;
  }
}

export async function fetchVoteDetails(payload) {
  try {
    const data = JSON.stringify(payload)
    const response = await axios.post(`${API_BASE}/votes`, data, {
      headers: {
        "Content-Type": "application/json",
      }
    });
    const vote = response.data;
    return vote
  } catch (error) {
    console.error("Fetch vote details error:", error);
    throw error;
  }
}

export async function fetchAllChats() {
  try {
    const resp = await axios.get(`${API_BASE}/chat`, {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      },
    })
    return resp.data
  } catch (error) {
    console.error("Fetch all chat error:", error);
    throw error;
  }
}

export async function fetchChatDetails(payload) {
  try {
    const data = JSON.stringify(payload)
    const resp = await axios.post(`${API_BASE}/chat/details`,data, {
      headers: {
        "Content-Type": "application/json",
      },
    })
    return resp.data
  } catch (error) {
    console.error("Fetch all chat error:", error);
    throw error;
  }
  
}

export async function castVote(payload) {
  try {
    const data = JSON.stringify(payload)
    const response = await axiosInstance.post(
      `/votes/cast`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Cast vote error:", error);
    throw error;
  }
}

// Optional helpers
function calculateProgress(vote) {
  const totalVotes = vote.voters?.length || 0;
  const quorum = vote.quorum || 1;
  return Math.min(Math.round((totalVotes / quorum) * 100), 100);
}

function calculateParticipation(vote) {
  // Can be same as progress or customized
  return calculateProgress(vote);
}


export const fetchTickets = async () => {
  try {
    const response = await axiosInstance.get("/tickets"); // no need to pass userId
    return response.data;
  } catch (error) {
    console.error("Error fetching tickets:", error);
    return { myTickets: [], communityTickets: [] };
  }
};