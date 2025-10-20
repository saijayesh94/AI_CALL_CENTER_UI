import Profile from "./pages/Profile";
import Ticket from "./pages/Ticket";
import Vote from "./pages/Vote";
import Home from "./pages/Home";
import TicketDetails from "./components/TicketDetails";
import MainLayout from "./layout/MainLayout";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ConfigProvider, theme } from "antd";
import Setting from "./pages/Setting";
import CallComponent from "./components/CallComponent";
import Login from "./pages/Login";

function App() {
  return (
    <ConfigProvider
      theme={{
        // 1. Use dark algorithm
        algorithm: theme.darkAlgorithm,
        components: {
          Menu: {
            // colorBgContainer: "#000",
            darkItemSelectedBg: "#1a1a1a",
            darkItemHoverBg: "#1a1a1a",
            // darkItemHoverColor: "red", // twxt of menu item on hover
          },
          Button: {
            defaultHoverBorderColor: "#737373ff",
          },
        },

        // 2. Combine dark algorithm and compact algorithm
        // algorithm: [theme.darkAlgorithm, theme.compactAlgorithm],
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/home"
            element={
              <MainLayout>
                <Home />
              </MainLayout>
            }
          />
          <Route
            path="/profile"
            element={
              <MainLayout>
                <Profile />
              </MainLayout>
            }
          />
          <Route
            path="/ticket"
            element={
              <MainLayout>
                <Ticket />
              </MainLayout>
            }
          />
          <Route
            path="/setting"
            element={
              <MainLayout>
                <Setting />
              </MainLayout>
            }
          />
          <Route
            path="/vote"
            element={
              <MainLayout>
                <Vote />
              </MainLayout>
            }
          />
          <Route
            path="/dummy"
            element={
              <MainLayout>
                <CallComponent />
              </MainLayout>
            }
          />
          <Route
            path="/ticketdetails/:ticketid"
            element={
              <MainLayout>
                <TicketDetails />
              </MainLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
