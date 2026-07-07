import { NavLink, useNavigate } from "react-router-dom";

import {
  FaHome,
  FaUsers,
  FaBuilding,
  FaBoxOpen,
  FaClipboardList,
  FaFileInvoice,
  FaMoneyBillWave,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div
      style={{
        width: "250px",
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        SaaS Billing
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <NavLink style={navStyle} to="/dashboard">
          <FaHome />
          Dashboard
        </NavLink>

        <NavLink style={navStyle} to="/users">
          <FaUsers />
          Users
        </NavLink>

        <NavLink style={navStyle} to="/companies">
          <FaBuilding />
          Companies
        </NavLink>

        <NavLink style={navStyle} to="/plans">
          <FaBoxOpen />
          Plans
        </NavLink>

        <NavLink style={navStyle} to="/subscriptions">
          <FaClipboardList />
          Subscriptions
        </NavLink>

        <NavLink style={navStyle} to="/invoices">
          <FaFileInvoice />
          Invoices
        </NavLink>

        <NavLink style={navStyle} to="/payments">
          <FaMoneyBillWave />
          Payments
        </NavLink>

        <NavLink style={navStyle} to="/reports">
          <FaChartBar />
          Reports
        </NavLink>

        <NavLink style={navStyle} to="/settings">
          <FaCog />
          Settings
        </NavLink>
      </div>

      <button
        onClick={logoutHandler}
        style={{
          marginTop: "40px",
          width: "100%",
          padding: "12px",
          background: "#ef4444",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "15px",
        }}
      >
        <FaSignOutAlt /> Logout
      </button>
    </div>
  );
}

const navStyle = ({ isActive }) => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "12px",
  borderRadius: "8px",
  textDecoration: "none",
  color: "#fff",
  background: isActive ? "#2563eb" : "transparent",
  transition: "0.3s",
});

export default Sidebar;