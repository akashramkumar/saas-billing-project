import { useEffect, useState } from "react";
import API from "../api/axios";

import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import Card from "../components/Card";

import RevenueChart from "../components/RevenueChart";
import SubscriptionChart from "../components/SubscriptionChart";
import InvoiceChart from "../components/InvoiceChart";

import "../styles/dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({});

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

      setStats(data.dashboard);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout>
      <h1>SaaS Billing Dashboard</h1>

      {/* Statistics Cards */}

      <div className="dashboard-grid">
        <StatCard
          title="Total Users"
          value={stats.totalUsers || 0}
          color="#2563eb"
        />

        <StatCard
          title="Total Plans"
          value={stats.totalPlans || 0}
          color="#9333ea"
        />

        <StatCard
          title="Subscriptions"
          value={stats.activeSubscriptions || 0}
          color="#22c55e"
        />

        <StatCard
          title="Invoices"
          value={stats.totalInvoices || 0}
          color="#f97316"
        />

        <StatCard
          title="Payments"
          value={stats.totalPayments || 0}
          color="#ec4899"
        />

        <StatCard
          title="Revenue"
          value={`₹ ${stats.totalRevenue || 0}`}
          color="#16a34a"
        />
      </div>

      {/* Charts */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
          gap: "25px",
          marginTop: "40px",
        }}
      >
        <Card title="Revenue">
          <RevenueChart revenue={stats.totalRevenue || 0} />
        </Card>

        <Card title="Subscriptions">
          <SubscriptionChart
            active={stats.activeSubscriptions || 0}
          />
        </Card>

        <Card title="Invoices">
          <InvoiceChart
            paid={stats.paidInvoices || 0}
            pending={stats.pendingInvoices || 0}
          />
        </Card>
      </div>

      {/* Recent Subscriptions */}

      {stats.recentSubscriptions?.length > 0 && (
        <Card title="Recent Subscriptions">
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th>Name</th>
                <th>Plan</th>
                <th>Price</th>
              </tr>
            </thead>

            <tbody>
              {stats.recentSubscriptions.map((item) => (
                <tr key={item._id}>
                  <td>{item.user?.name}</td>

                  <td>{item.subscription?.name}</td>

                  <td>₹ {item.subscription?.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </Layout>
  );
}

export default Dashboard;