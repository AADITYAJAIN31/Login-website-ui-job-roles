import image2 from "../assets/image2.png";
import { useState } from "react";
import { useEffect } from "react";
import image1 from "../assets/image1.jpg";

function Admin() {
  const[alljobs,setalljobs]=useState([]);
  const[currentname,setcurrentname]=useState("");
  const[currentemail,setcurrentemail]=useState("");
  const [allusers, setallusers] = useState([]);
  const [applications, setapplications] = useState([]);
  const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  useEffect(() => {
    fetchModels();
  }, []);

  async function fetchModels() {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/auth/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Failed to fetch models");
      const data = await res.json();
      setallusers(data);
    } catch (err) {
      console.error("Error fetching models:", err);
    }
  }
  useEffect(()=>{
    fetchNameEmail();
  },[]);
  async function fetchNameEmail(){
    try{
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/auth/getnameemail`,{
        headers:{
          Authorization: `Bearer ${token}`,
        },
      });
      if(!res.ok) throw new Error("Failed to fetch name and email");
      const data= await res.json();
      setcurrentname(data.name);
      setcurrentemail(data.email);
    } catch(err){
      console.error("Error fetching name and email:",err);
    }
  }
  async function deleteUser(id){
    try{
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/auth/user/${id}`,{
        method: "DELETE",
        headers:{
          Authorization: `Bearer ${token}`,
        },
      });
      if(!res.ok) throw new Error("failed to delete user");
      setallusers(allusers.filter(user => user._id !== id));
    } catch(err){
      console.error("error in delete user",err);
    }
  }
  const canditate = allusers.filter((user) => user.role === "Candidate").length;
  const recruiters = allusers.filter((user) => user.role === "Recruiter").length;
  const admin = allusers.filter((user) => user.role === "Admin").length;
  useEffect(()=>{
    fetchJobs();
  })
   async function fetchJobs() {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/models/alljobs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("failed to fetch jobs");
      const data = await res.json();
      setalljobs(data);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(()=>{
    fetchapplications();
  })
   async function fetchapplications(){
    try{
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/models/admin/applications`,{
        headers:{
          Authorization: `Bearer ${token}`,
        },
      });
      if(!res.ok) throw new Error("failed to fetch applications");
      const data= await res.json();
      setapplications(data);
    } catch(error){
      console.error(error);
    }
   }
  return (
    <>
      <header className="admin-header">
        <div className="header-left">
          <h1 className="header-title">Role-Based Auth System</h1>
          <span className="role-badge admin-badge">
            <img src={image1} alt="admin" className="badge-icon" />
            Admin
          </span>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span className="user-name">{currentname}</span>
            <span className="user-email">{currentemail}</span>
          </div>
        </div>
      </header>

      <main className="admin-main">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Admin Dashboard</h1>
          <p className="dashboard-subtitle">
            Manage users and view system-wide reports
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-header">
              <h3 className="stat-title">Total users</h3>
              <span className="stat-icon">👥</span>
            </div>
            <p className="stat-value">{allusers.length}</p>
            <p className="stat-detail">
              {canditate} candidates, {recruiters} recruiters
            </p>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3 className="stat-title">Total jobs</h3>
              <span className="stat-icon">💼</span>
            </div>
            <p className="stat-value">{alljobs.length}</p>
            <p className="stat-detail">{alljobs.length} active</p>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3 className="stat-title">Applications</h3>
              <span className="stat-icon">📄</span>
            </div>
            <p className="stat-value">{applications.length}</p>
            <p className="stat-detail">All applications</p>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3 className="stat-title">Admins</h3>
              <span className="stat-icon">👤</span>
            </div>
            <p className="stat-value">{admin}</p>
            <p className="stat-detail">System administrators</p>
          </div>
        </div>

        <div className="user-management-section">
          <div className="section-header">
            <h3 className="section-title">User Management</h3>
            <p className="section-subtitle">View and manage all system users</p>
          </div>

          <div className="table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {allusers.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span
                        className={`role-badge ${user.role.toLowerCase()}-badge`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      {user.role === "Admin" ? (
                        <button className="delete-btn" disabled>
                          <img src={image2} alt="delete" />
                        </button>
                      ) : (
                        <button className="delete-btn" onClick={() => deleteUser(user._id)}>
                          <img src={image2} alt="delete" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}

export default Admin;
