import { useEffect, useState } from "react";
import API from "../api/axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Reports() {

  const [report, setReport] = useState({});

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {

    try {

      const token = localStorage.getItem("token");

      const { data } = await API.get("/reports", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReport(data.report);

    } catch (error) {

      console.log(error);

    }

  };

  const cardStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,.1)",
    textAlign: "center",
  };

  return (

    <div style={{ display: "flex" }}>

      <Sidebar />

      <div style={{ flex: 1 }}>

        <Navbar />

        <div style={{ padding: "30px" }}>

          <h1>Reports</h1>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(220px,1fr))",
              gap: "20px",
              marginTop: "30px",
            }}
          >

            <div style={cardStyle}>
              <h3>Total Users</h3>
              <h2>{report.totalUsers || 0}</h2>
            </div>

            <div style={cardStyle}>
              <h3>Revenue</h3>
              <h2>₹ {report.totalRevenue || 0}</h2>
            </div>

            <div style={cardStyle}>
              <h3>Invoices</h3>
              <h2>{report.totalInvoices || 0}</h2>
            </div>

            <div style={cardStyle}>
              <h3>Payments</h3>
              <h2>{report.totalPayments || 0}</h2>
            </div>

            <div style={cardStyle}>
              <h3>Subscriptions</h3>
              <h2>{report.activeSubscriptions || 0}</h2>
            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Reports;