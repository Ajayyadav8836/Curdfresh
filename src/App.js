import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: ""
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://127.0.0.1:5000/users", formData);

      alert("User added successfully ✅");

      setFormData({
        name: "",
        mobile: "",
        email: ""
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1>📋 User Dashboard</h1>

      <form onSubmit={handleSubmit} className="form">
        
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="mobile"
          placeholder="Enter Mobile Number"
          value={formData.mobile}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>

      </form>
    </div>
  );
}

export default App;