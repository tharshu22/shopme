import { useState } from "react";
import "./ManageUsers.css";

function ManageUsers() {

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Rahul",
      email: "rahul@gmail.com",
      mobile: "9876543210",
      role: "Customer"
    },
    {
      id: 2,
      name: "Priya",
      email: "priya@gmail.com",
      mobile: "9876501234",
      role: "Customer"
    },
    {
      id: 3,
      name: "Arun",
      email: "arun@gmail.com",
      mobile: "9876549876",
      role: "Customer"
    }
  ]);

  const deleteUser = (id) => {

    const confirmDelete = window.confirm("Delete this user?");

    if (confirmDelete) {
      setUsers(users.filter((user) => user.id !== id));
    }

  };

  return (

    <div className="manage-users">

      <h1>👥 Manage Users</h1>

      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Role</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr key={user.id}>

              <td>{user.id}</td>

              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>{user.mobile}</td>

              <td>{user.role}</td>

              <td>

                <button
                  className="delete-btn"
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default ManageUsers;