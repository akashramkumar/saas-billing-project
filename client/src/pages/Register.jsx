import { useState } from "react";
import API from "../api/axios";

function Register() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/register", form);

      alert(res.data.message);

      // Clear form after successful registration
      setForm({
        name: "",
        company: "",
        email: "",
        password: "",
      });

    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div style={{ width: "350px", margin: "80px auto" }}>
      <h2>Register</h2>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={changeHandler}
          required
        />

        <br /><br />

        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={form.company}
          onChange={changeHandler}
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={changeHandler}
          required
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={changeHandler}
          required
        />

        <br /><br />

        <button type="submit">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;