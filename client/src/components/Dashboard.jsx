import { useEffect, useState } from "react";
import API from "../api/axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";

import RevenueChart from "../components/RevenueChart";
import SubscriptionChart from "../components/SubscriptionChart";
import InvoiceChart from "../components/InvoiceChart";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPlans: 0,
    activeSubscriptions: 0,
    totalInvoices: 0,
    totalPayments: 0,
    totalRevenue: 0,
    paidInvoices: 0,
    pendingInvoices: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(data);

      if (data.success) {
        setStats(data.dashboard);
      }
    } catch (error) {
      console.log("Dashboard Error:", error.response?.data || error.message);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        background: "#f4f7fb",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Navbar />

        <div style={{ padding: "30px" }}>
          <h1 style={{ marginBottom: "30px" }}>
            SaaS Billing Dashboard
          </h1>

          {/* Cards */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: "20px",
            }}
          >
            <DashboardCard
              title="Total Users"
              value={stats.totalUsers}
            />

            <DashboardCard
              title="Plans"
              value={stats.totalPlans}
            />

            <DashboardCard
              title="Subscriptions"
              value={stats.activeSubscriptions}
            />

            <DashboardCard
              title="Invoices"
              value={stats.totalInvoices}
            />

            <DashboardCard
              title="Payments"
              value={stats.totalPayments}
            />

            <DashboardCard
              title="Revenue"
              value={`₹ ${stats.totalRevenue}`}
            />
          </div>

          {/* Charts */}

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "40px",
              marginTop: "50px",
            }}
          >
            <RevenueChart
              revenue={stats.totalRevenue}
            />

            <SubscriptionChart
              active={stats.activeSubscriptions}
            />

            <InvoiceChart
              paid={stats.paidInvoices}
              pending={stats.pendingInvoices}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;