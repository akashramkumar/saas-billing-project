import { useEffect, useState } from "react";
import API from "../api/axios";

import Layout from "../components/Layout";
import Card from "../components/Card";
import Table from "../components/Table";

function Companies() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/companies", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCompanies(data.companies || []);

    } catch (error) {
      console.log(error);
    }
  };

  const filteredCompanies = companies.filter((company) =>
    company.companyName
      ?.toLowerCase()
      .includes(search.toLowerCase()) ||
    company.email
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <Layout>
      <h1>Companies Management</h1>

      <Card>

        <input
          type="text"
          placeholder="Search Company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            fontSize: "15px",
          }}
        />

        <Table
          columns={[
            "Company",
            "Email",
            "Phone",
            "Status",
          ]}
          data={filteredCompanies.map((company) => ({
            Company: company.companyName,
            Email: company.email,
            Phone: company.phone,
            Status: company.status,
          }))}
        />

      </Card>
    </Layout>
  );
}

export default Companies;