import React from "react";
import "./App.css";

// Header Component
function Header() {
  return (
    <header className="header">
      <h1>Student Dashboard</h1>
    </header>
  );
}

// Welcome Component using props
function Welcome({ name }) {
  return <h2 className="welcome">Welcome, {name}!</h2>;
}

// Footer Component
function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 Student Portal</p>
    </footer>
  );
}

// Main App Component
function App() {
  // Array of student names to render dynamically
  const students = ["Deepak", "Amit", "Riya", "Karthik"];

  return (
    <div className="dashboard">
      <Header />
      <div className="center-content">
        {/* Dynamically render Welcome for each name */}
        {students.map((student, index) => (
          <Welcome key={index} name={student} />
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default App;
