import { useEffect, useState } from "react";
import API from "../api/axios";

import Layout from "../components/Layout";
import Card from "../components/Card";
import Table from "../components/Table";

function Plans() {
  const [plans, setPlans] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    price: "",
    duration: "",
    features: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/subscriptions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPlans(data.subscriptions || []);
    } catch (error) {
      console.log(error);
    }
  };

  const changeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const payload = {
        ...form,
        features: form.features
          .split(",")
          .map((item) => item.trim()),
      };

      if (editId) {
        await API.put(`/subscriptions/${editId}`, payload, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Plan Updated Successfully");
      } else {
        await API.post("/subscriptions", payload, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Plan Added Successfully");
      }

      setForm({
        name: "",
        price: "",
        duration: "",
        features: "",
      });

      setEditId(null);

      fetchPlans();

    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const editPlan = (plan) => {
    setEditId(plan._id);

    setForm({
      name: plan.name,
      price: plan.price,
      duration: plan.duration,
      features: plan.features?.join(", "),
    });
  };

  const deletePlan = async (id) => {
    if (!window.confirm("Delete this plan?")) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/subscriptions/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Plan Deleted");

      fetchPlans();

    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const filteredPlans = plans.filter((plan) =>
    plan.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>

      <h1>Subscription Plans</h1>

      <Card>

        <form onSubmit={submitHandler}>

          <input
            type="text"
            name="name"
            placeholder="Plan Name"
            value={form.name}
            onChange={changeHandler}
          />

          <br /><br />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={changeHandler}
          />

          <br /><br />

          <input
            type="number"
            name="duration"
            placeholder="Duration (Days)"
            value={form.duration}
            onChange={changeHandler}
          />

          <br /><br />

          <input
            type="text"
            name="features"
            placeholder="Feature1, Feature2..."
            value={form.features}
            onChange={changeHandler}
          />

          <br /><br />

          <button type="submit">
            {editId ? "Update Plan" : "Add Plan"}
          </button>

        </form>

      </Card>

      <br />

      <Card>

        <input
          type="text"
          placeholder="Search Plan..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
          }}
        />

        <Table
          columns={[
            "Plan",
            "Price",
            "Duration",
            "Features",
            "Actions",
          ]}
          data={filteredPlans.map((plan) => ({
            Plan: plan.name,
            Price: `₹ ${plan.price}`,
            Duration: `${plan.duration} Days`,
            Features: plan.features?.join(", "),
            Actions: (
              <>
                <button onClick={() => editPlan(plan)}>
                  Edit
                </button>

                {" "}

                <button onClick={() => deletePlan(plan._id)}>
                  Delete
                </button>
              </>
            ),
          }))}
        />

      </Card>

    </Layout>
  );
}

export default Plans;