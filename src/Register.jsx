import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "https://employee-react.onrender.com/emp/register",
        { name, email, password }
      );

      setMessage(res.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (err) {

      setMessage(
        err.response?.data?.message || "Register failed"
      );
    }
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        .auth-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #4f46e5, #3b82f6);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .auth-card {
          background: #fff;
          padding: 30px;
          width: 100%;
          max-width: 380px;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        }

        .auth-title {
          text-align: center;
          margin-bottom: 25px;
          color: #333;
        }

        .auth-input {
          width: 100%;
          padding: 12px;
          margin-bottom: 15px;
          border: 1px solid #ccc;
          border-radius: 6px;
          font-size: 14px;
        }

        .auth-input:focus {
          outline: none;
          border-color: #4f46e5;
        }

        .auth-btn {
          width: 100%;
          padding: 12px;
          background: #4f46e5;
          border: none;
          color: white;
          font-size: 15px;
          border-radius: 6px;
          cursor: pointer;
        }

        .auth-btn:hover {
          background: #4338ca;
        }

        .auth-message {
          text-align: center;
          margin-top: 12px;
          color: red;
          font-size: 14px;
        }

        .auth-link {
          margin-top: 20px;
          text-align: center;
          font-size: 14px;
          color: #555;
        }

        .auth-link span {
          color: #4f46e5;
          cursor: pointer;
          font-weight: bold;
        }

        .auth-link span:hover {
          text-decoration: underline;
        }
      `}</style>

      <div className="auth-container">

        <div className="auth-card">

          <h2 className="auth-title">Create Account</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Full Name"
              className="auth-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" className="auth-btn">
              REGISTER
            </button>

          </form>

          {message && (
            <p className="auth-message">{message}</p>
          )}

          <div className="auth-link">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>
              Login
            </span>
          </div>

        </div>

      </div>
    </>
  );
}

export default Register;
