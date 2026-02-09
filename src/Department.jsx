import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Department() {

  const [deptName, setDeptName] = useState("");
  const [description, setDescription] = useState("");
  const [departments, setDepartments] = useState([]);

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const API = "https://employee-react.onrender.com/emp";

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  const config = {
    headers: {
      Authorization: token,
    },
  };

  const fetchDepartments = async () => {
    try {
      const res = await axios.get(`${API}/departments`, config);
      setDepartments(res.data);
    } catch {
      alert("Fetch failed");
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!deptName || !description) {
      alert("Fill all fields");
      return;
    }

    try {

      await axios.post(
        `${API}/add-department`,
        {
          dept_name: deptName,
          description,
        },
        config
      );

      alert("Added");

      setDeptName("");
      setDescription("");

      fetchDepartments();

    } catch {
      alert("Add failed");
    }
  };

  const handleView = async (id) => {
    try {

      const res = await axios.get(
        `${API}/department/${id}`,
        config
      );

      alert(
        `Name: ${res.data.dept_name}\nDesc: ${res.data.description}`
      );

    } catch {
      alert("Cannot view");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete?")) return;

    try {

      await axios.delete(
        `${API}/delete-department/${id}`,
        config
      );

      alert("Deleted");

      fetchDepartments();

    } catch {
      alert("Delete failed");
    }
  };

  return (
    <>
      <style>{`
        body {
          font-family: Arial, sans-serif;
          background: #f1f5f9;
          margin: 0;
        }

        .box {
          max-width: 700px;
          margin: 30px auto;
          background: white;
          padding: 20px;
          border-radius: 5px;
          box-shadow: 0 0 5px rgba(0,0,0,0.1);
        }

        h2 {
          text-align: center;
        }

        input {
          width: 100%;
          padding: 8px;
          margin-bottom: 10px;
          border: 1px solid #ccc;
          border-radius: 4px;
        }

        button {
          padding: 8px 12px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }

        button:hover {
          background: #1d4ed8;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 15px;
        }

        th, td {
          border: 1px solid #ccc;
          padding: 8px;
        }

        th {
          background: #e5e7eb;
        }
      `}</style>

      <div className="box">

        <h2>Department</h2>

        <form onSubmit={handleAdd}>

          <input
            type="text"
            placeholder="Department Name"
            value={deptName}
            onChange={(e) => setDeptName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button type="submit">Add</button>

        </form>

        <table>

          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {departments.map((d) => (
              <tr key={d._id}>

                <td>{d.dept_name}</td>

                <td>{d.description}</td>

                <td>

                  <button onClick={() => handleView(d._id)}>
                    View
                  </button>{" "}

                  <button onClick={() => handleDelete(d._id)}>
                    Delete
                  </button>

                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </>
  );
}

export default Department;
