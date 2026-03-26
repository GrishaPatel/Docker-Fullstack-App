import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch users
  const fetchUsers = () => {
    fetch("http://localhost:5000/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add or Update user
  const handleSubmit = async () => {
    if (!name) return;

    if (editingId) {
      // UPDATE
      await fetch(`http://localhost:5000/users/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
      });
      setEditingId(null);
    } else {
      // ADD
      await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
      });
    }

    setName("");
    fetchUsers();
  };

  // Delete user
  const deleteUser = async (id) => {
    await fetch(`http://localhost:5000/users/${id}`, {
      method: "DELETE"
    });
    fetchUsers();
  };

  // Edit user
  const editUser = (user) => {
    setName(user.name);
    setEditingId(user._id);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>User Management (CRUD)</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
        style={{ marginRight: "10px", padding: "5px" }}
      />

      <button onClick={handleSubmit}>
        {editingId ? "Update User" : "Add User"}
      </button>

      <h2 style={{ marginTop: "20px" }}>Users:</h2>

      {users.map((user) => (
        <div key={user._id} style={{ marginBottom: "10px" }}>
          {user.name}

          <button
            onClick={() => editUser(user)}
            style={{ marginLeft: "10px" }}
          >
            Edit
          </button>

          <button
            onClick={() => deleteUser(user._id)}
            style={{ marginLeft: "10px", color: "red" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;