import React from "react";
import "./App.css";
// import "./CSS/Registration.css";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import SideBar from "./components/SideBar";
import Dashboard from "./pages/Dashboard";
import Profile from "./setting-pages/Profile.jsx";
import Feedback from "./setting-pages/Feedback.jsx";
import LeaveRequests from "./pages/LeaveRequests.jsx";
import ChangePassword from "./setting-pages/ChangePassword.jsx";
// Layout with sidebar
function MainLayout() {
  return (
    <div className="layout">
      <div className="sidebar">
        <SideBar />
      </div>
      <div className="main">
        <Outlet />
      </div>
    </div>
  );
}
function App() {
  return (
    <div className="layout">
      <div className="sidebar">
        <SideBar />
      </div>
      <div className="main">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leavehistory" element={<LeaveRequests />} />
          <Route path="/settings/profile" element={<Profile />} />
          {/* <Route path="/leavehistory/pendingleave" element={<PendingLeave />} /> */}
          <Route path="/settings/feedback" element={<Feedback />} />
          <Route path="/settings/changeprofile" element={<ChangePassword />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
