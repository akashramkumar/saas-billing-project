import { useEffect, useState } from "react";
import API from "../api/axios";

import Layout from "../components/Layout";
import Card from "../components/Card";
import Table from "../components/Table";

function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/invoices", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setInvoices(data.invoices || []);
    } catch (error) {
      console.log(error);
    }
  };

  const payInvoice = async (invoice) => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/payments",
        {
          invoiceId: invoice._id,
          paymentMethod: "UPI",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Payment Successful");

      fetchInvoices();
    } catch (error) {
      alert(error.response?.data?.message || "Payment Failed");
    }
  };

  const downloadPDF = async (id) => {
    try {
      const token = localStorage.getItem("token");

      window.open(
        `http://localhost:5000/api/pdf/invoice/${id}?token=${token}`,
        "_blank"
      );
    } catch (error) {
      console.log(error);
    }
  };

  const filteredInvoices = invoices.filter((invoice) =>
    invoice.subscription?.name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <Layout>
      <h1>Invoices</h1>

      <Card>
        <input
          type="text"
          placeholder="Search Invoice..."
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
            "Plan",
            "Amount",
            "Status",
            "Created",
            "Actions",
          ]}
          data={filteredInvoices.map((invoice) => ({
            Plan: invoice.subscription?.name,
            Amount: `₹ ${invoice.amount}`,
            Status: invoice.status,
            Created: new Date(
              invoice.createdAt
            ).toLocaleDateString(),

            Actions: (
              <>
                {invoice.status === "Pending" && (
                  <button
                    onClick={() => payInvoice(invoice)}
                    style={{ marginRight: "10px" }}
                  >
                    Pay
                  </button>
                )}

                <button
                  onClick={() => downloadPDF(invoice._id)}
                >
                  PDF
                </button>
              </>
            ),
          }))}
        />
      </Card>
    </Layout>
  );
}

export default Invoices;