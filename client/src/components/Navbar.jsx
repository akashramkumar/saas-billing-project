function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        height: "70px",
        background: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 30px",
        boxShadow: "0 2px 5px rgba(0,0,0,.1)",
      }}
    >
      <h2>Dashboard</h2>

      <h3>{user?.name}</h3>
    </div>
  );
}

export default Navbar;