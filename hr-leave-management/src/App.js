import React from "react";
import "./App.css";

function App() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Leave Applied Successfully!");
  };

  return (
    <div className="container">
      <h1>HR Employee Leave Management Tool</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Employee Name"
          required
        />

        <select>
          <option>Casual Leave</option>
          <option>Sick Leave</option>
          <option>Earned Leave</option>
        </select>

        <input type="date" required />

        <input type="date" required />

        <textarea
          placeholder="Reason for Leave"
        ></textarea>

        <button type="submit">
          Apply Leave
        </button>

      </form>
    </div>
  );
}

export default App;