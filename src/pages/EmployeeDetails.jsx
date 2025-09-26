// src/pages/EmployeeDetails.jsx
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

export default function EmployeeDetails() {
  // Static 25 employees data
  const initialEmployees = [
    { id: 1, name: "Alice Johnson", email: "alice.johnson@example.com", role: "Admin" },
    { id: 2, name: "Bob Smith", email: "bob.smith@example.com", role: "SuperAdmin" },
    { id: 3, name: "Charlie Brown", email: "charlie.brown@example.com", role: "Employee" },
    { id: 4, name: "Diana Prince", email: "diana.prince@example.com", role: "Trainee" },
    { id: 5, name: "Ethan Hunt", email: "ethan.hunt@example.com", role: "Admin" },
    { id: 6, name: "Shahanad", email: "shahanadmuhammad361@gmail.com", role: "SuperAdmin" },
    { id: 7, name: "George Martin", email: "george.martin@example.com", role: "Employee" },
    { id: 8, name: "Hannah Lee", email: "hannah.lee@example.com", role: "Trainee" },
    { id: 9, name: "Ian Somerhalder", email: "ian.somerhalder@example.com", role: "Admin" },
    { id: 10, name: "Anandu Saseendren", email: "anandusaseendrenkm@gmail.com", role: "SuperAdmin" },
    { id: 11, name: "Kevin Hart", email: "kevin.hart@example.com", role: "Employee" },
    { id: 12, name: "Laura Palmer", email: "laura.palmer@example.com", role: "Trainee" },
    { id: 13, name: "Michael Scott", email: "michael.scott@example.com", role: "Admin" },
    { id: 14, name: "Nancy Drew", email: "nancy.drew@example.com", role: "SuperAdmin" },
    { id: 15, name: "Oscar Wilde", email: "oscar.wilde@example.com", role: "Employee" },
    { id: 16, name: "Pam Beesly", email: "pam.beesly@example.com", role: "Trainee" },
    { id: 17, name: "Quentin Tarantino", email: "quentin.tarantino@example.com", role: "Admin" },
    { id: 18, name: "Rachel Green", email: "rachel.green@example.com", role: "SuperAdmin" },
    { id: 19, name: "Steve Rogers", email: "steve.rogers@example.com", role: "Employee" },
    { id: 20, name: "Tina Fey", email: "tina.fey@example.com", role: "Trainee" },
    { id: 21, name: "Uma Thurman", email: "uma.thurman@example.com", role: "Admin" },
    { id: 22, name: "Victor Stone", email: "victor.stone@example.com", role: "SuperAdmin" },
    { id: 23, name: "Wanda Maximoff", email: "wanda.maximoff@example.com", role: "Employee" },
    { id: 24, name: "Xander Cage", email: "xander.cage@example.com", role: "Trainee" },
    { id: 25, name: "Yara Shahidi", email: "yara.shahidi@example.com", role: "Admin" },
  ];

  const [employees, setEmployees] = useState(initialEmployees);
  const [editingId, setEditingId] = useState(null);
  const [editedEmployee, setEditedEmployee] = useState({});

  const handleEdit = (employee) => {
    setEditingId(employee.id);
    setEditedEmployee(employee);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedEmployee((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === editingId ? editedEmployee : emp))
    );
    setEditingId(null);
    alert("Employee details saved!");
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-full">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 pt-16 p-6 bg-gray-100">
        <TopBar />

        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          Employee Details
        </h2>

        <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">ID</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Name</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Email</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Role</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td className="px-6 py-4">{emp.id}</td>
                  <td className="px-6 py-4">
                    {editingId === emp.id ? (
                      <input
                        type="text"
                        name="name"
                        value={editedEmployee.name}
                        onChange={handleChange}
                        className="border p-1 rounded w-full"
                      />
                    ) : (
                      emp.name
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {editingId === emp.id ? (
                      <input
                        type="email"
                        name="email"
                        value={editedEmployee.email}
                        onChange={handleChange}
                        className="border p-1 rounded w-full"
                      />
                    ) : (
                      emp.email
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {editingId === emp.id ? (
                      <select
                        name="role"
                        value={editedEmployee.role}
                        onChange={handleChange}
                        className="border p-1 rounded w-full"
                      >
                        <option value="Admin">Admin</option>
                        <option value="SuperAdmin">SuperAdmin</option>
                        <option value="Employee">Employee</option>
                        <option value="Trainee">Trainee</option>
                      </select>
                    ) : (
                      emp.role
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {editingId === emp.id ? (
                      <button
                        onClick={handleSave}
                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEdit(emp)}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                      >
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
