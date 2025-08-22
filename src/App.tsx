import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Login from "./screens/Login";
import Home from "./screens/Home";
import MarkAttendance from "./screens/MarkAttendance";
import DailyReports from "./screens/DailyReports";
import Allowance from "./screens/Allowance";
import AddSchool from "./screens/AddSchool";
import { useAuth } from "./hooks/useAuth";
import "./App.css";

function App() {
  const { isAuthenticated } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (!isAuthenticated) {
    return (
      <Router>
        <Login />
        <Toaster position="top-right" />
      </Router>
    );
  }

  return (
    <Router>
      <div className="flex h-screen bg-gray-50">
        <Sidebar isOpen={sidebarOpen} />
        <div className="flex-1 flex flex-col transition-all duration-300">
          <Header onMenuClick={toggleSidebar} />
          <main className="flex-1 overflow-y-auto p-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/mark-attendance" element={<MarkAttendance />} />
              <Route path="/daily-reports" element={<DailyReports />} />
              <Route path="/allowance" element={<Allowance />} />
              <Route path="/add-school" element={<AddSchool />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
      <Toaster position="top-right" />
    </Router>
  );
}

export default App;
