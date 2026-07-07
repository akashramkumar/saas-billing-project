import { useEffect, useState } from "react";
import API from "../api/axios";

import Layout from "../components/Layout";
import Card from "../components/Card";
import Table from "../components/Table";

function Payments() {
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/payments", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPayments(data.payments || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredPayments = payments.filter((payment) =>
    payment.transactionId
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <Layout>
      <h1>Payments</h1>

      <Card>
        <input
          type="text"
          placeholder="Search Transaction ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #ddd",
          }}
        />

        <Table
          columns={[
            "Transaction ID",
            "Invoice",
            "Amount",
            "Method",
            "Status",
            "Date",
          ]}
          data={filteredPayments.map((payment) => ({
            "Transaction ID": payment.transactionId,
            Invoice: payment.invoice?._id,
            Amount: `₹ ${payment.amount}`,
            Method: payment.paymentMethod,
            Status: payment.status,
            Date: new Date(
              payment.paymentDate
            ).toLocaleDateString(),
          }))}
        />
      </Card>
    </Layout>
  );
}

export default Payments;