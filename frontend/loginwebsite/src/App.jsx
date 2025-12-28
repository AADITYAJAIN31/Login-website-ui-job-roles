import { useState } from "react";
import {useNavigate} from 'react-router-dom';
import Canditate from './components/Canditate.jsx';
import Recruiter from './components/Recruiter.jsx';
import Admin from './components/Admin.jsx';
import Signup from "./components/Signup.jsx";
import { Link } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<SignIn />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/Canditate" element={<Canditate/>}/>
          <Route path="/Recruiter" element={<Recruiter/>}/>
          <Route path="/Admin" element={<Admin/>}/>
        </Routes>
      </Router>
    </>
  );
}
function SignIn() {
  const navigate=useNavigate();
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/SignIn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Sign In successful!");
        setemail("");
        setpassword("");
        localStorage.setItem("token", data.token);
        if (data.role === "Candidate") navigate("/Canditate");
        if (data.role === "Recruiter") navigate("/Recruiter");
        if (data.role === "Admin") navigate("/Admin");
      } else {
        alert(data.message || "Sign In failed!");
      }
    } catch (err) {
      alert("Incorrect password");
      console.error(err);
    }
  };
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Role-Based Auth System</h1>
        <p className="auth-subtitle">
          Sign in or create an account to access your dashboard
        </p>
        <div className="auth-tabs">
          <Link to="/">
            <button className="tab-button active">Sign In</button>
          </Link>
          <Link to="/Signup">
            <button className="tab-button">Sign Up</button>
          </Link>
        </div>
        <form onSubmit={handleSignIn}>
        <div className="form-group">
          <label htmlFor="Email" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-input"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            required/>
        </div>
        <div className="form-group">
          <label htmlFor="Password" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-input"
            placeholder="........"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            required
          />
        </div>
        <button className="submit-button">Sign In</button>
        </form>
      </div>
    </div>
  );
}
export default App;