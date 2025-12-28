import { useState } from "react";
import {useNavigate} from "react-router-dom";
import { Link } from "react-router-dom";
function Signup() {
  const navigate=useNavigate();
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [role, setrole] = useState("");
  const handleSignup=async (e)=>{
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/auth/Signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role })
  });

  const data = await res.json();

  if (res.ok) {
    alert("Signup successful!");
    setname("");
    setemail("");
    setpassword("");
    setrole("");
    localStorage.setItem("token", data.token);
    if (data.role === "Candidate") navigate("/Canditate");
    if (data.role === "Recruiter") navigate("/Recruiter");
    if (data.role === "Admin") navigate("/Admin");
  }
  else {
    alert(data.message || "Signup failed!");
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
            <button className="tab-button">Sign In</button>
          </Link>
          <Link to="/Signup">
            <button className="tab-button active">Sign Up</button>
          </Link>
        </div>
        <form onSubmit={handleSignup}>
        <div className="form-group">
          <label htmlFor="Full Name" className="form-label">
            Full Name
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setname(e.target.value)}
            required/>
        </div>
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
            required/>
        </div>
        <div className="form-group">
          <label htmlFor="Role" className="form-label">
            Role
          </label>
          <select
            className="form-select"
            value={role}
            onChange={(e) => setrole(e.target.value)}
            required>
            <option value="">Select your role</option>
            <option value="Candidate">Candidate</option>
            <option value="Recruiter">Recruiter</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <button className="submit-button">Sign Up</button>
        </form>
      </div>
    </div>
  );
}
export default Signup;