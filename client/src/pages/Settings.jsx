import { useState } from "react";

import Layout from "../components/Layout";
import Card from "../components/Card";

function Settings() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    role: user?.role || "",
  });

  const changeHandler = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const saveHandler = (e) => {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify(profile));

    alert("Profile Updated Successfully");
  };

  return (
    <Layout>
      <h1>Settings</h1>

      <Card>
        <form onSubmit={saveHandler}>

          <label>Name</label>

          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={changeHandler}
            style={inputStyle}
          />

          <label>Email</label>

          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={changeHandler}
            style={inputStyle}
          />

          <label>Role</label>

          <input
            type="text"
            name="role"
            value={profile.role}
            disabled
            style={inputStyle}
          />

          <button style={buttonStyle}>
            Save Changes
          </button>

        </form>
      </Card>
    </Layout>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  marginBottom: "20px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontSize: "15px",
};

const buttonStyle = {
  padding: "12px 20px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
};

export default Settings;