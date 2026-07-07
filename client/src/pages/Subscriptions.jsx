import { useEffect, useState } from "react";
import API from "../api/axios";

import Layout from "../components/Layout";
import Card from "../components/Card";
import Table from "../components/Table";

function Subscriptions() {
  const [subscriptions, setSubscriptions] = useState([]);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/user-subscriptions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSubscriptions(data.subscriptions || []);
    } catch (error) {
      console.log(error);
    }
  };

  const cancelSubscription = async (id) => {
    if (!window.confirm("Cancel this subscription?")) return;

    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/user-subscriptions/cancel/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Subscription Cancelled");

      fetchSubscriptions();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Layout>
      <h1>My Subscriptions</h1>

      <Card>
        <Table
          columns={[
            "Plan",
            "Start Date",
            "End Date",
            "Status",
            "Action",
          ]}
          data={subscriptions.map((sub) => ({
            Plan: sub.subscription?.name,
            "Start Date": new Date(sub.startDate).toLocaleDateString(),
            "End Date": new Date(sub.endDate).toLocaleDateString(),
            Status: sub.status,
            Action:
              sub.status === "Active" ? (
                <button onClick={() => cancelSubscription(sub._id)}>
                  Cancel
                </button>
              ) : (
                "-"
              ),
          }))}
        />
      </Card>
    </Layout>
  );
}

export default Subscriptions;