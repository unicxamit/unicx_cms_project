import React from "react";

import Dashboard_sidebar from "./Dashboard_sidebar";
import { Outlet } from "react-router-dom";
import "../assets/admin_dashboard.css";
const AdminDashboard = () => {
  return (
    <div className="dashboard_layout">

      <div className="sidebar_wrapper">
        <Dashboard_sidebar />
      </div>

      <div className="content_wrapper">
        <Outlet />
      </div>

    </div>
  );
};

export default AdminDashboard;
