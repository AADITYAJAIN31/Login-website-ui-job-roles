import { useState, useEffect } from "react";
import image3 from "../assets/image3.png";
import image2 from "../assets/image2.png";

function Recruiter() {
  const [alljobs, setalljobs] = useState([]);
  const [applications, setapplications] = useState([]);
  const [accepted, setaccepted] = useState(0);
  const [rejected, setrejected] = useState(0);
  const [jobsrole, setjobsrole] = useState("");
  const [description, setdescription] = useState("");
  const [location, setlocation] = useState("Remote");
  const [salary, setsalary] = useState("Competitive");
  const [jobtype, setjobtype] = useState("Full-time");
  const [currentname, setcurrentname] = useState("");
  const [currentemail, setcurrentemail] = useState("");
  const [modal, setmodal] = useState(false);
  const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  useEffect(() => {
    fetchNameEmail();
  }, []);

  async function fetchNameEmail() {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/auth/getnameemail`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Failed to fetch name and email");
      const data = await res.json();
      setcurrentname(data.name);
      setcurrentemail(data.email);
    } catch (err) {
      console.error("Error fetching name and email:", err);
    }
  }

  useEffect(() => {
    fetchModels();
  }, []);

  async function fetchModels() {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/models`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Failed to fetch models");
      const data = await res.json();
      setalljobs(data);
    } catch (err) {
      console.error("Error fetching models:", err);
    }
  }

  async function deletejob(id) {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/models/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("failed to delete job");
      setalljobs(alljobs.filter((job) => job._id !== id));
      alert("you want to delete this job");
    } catch (err) {
      console.error("error in delete job", err);
    }
  }

  async function add(e) {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/models`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          jobsrole,
          description,
          location,
          salary,
          jobtype,
        }),
      });
      if (!res.ok) throw new Error("Failed to add");
      const saved = await res.json();
      alert("Jobs added");
      setalljobs((prev) => [saved, ...prev]);
      setjobsrole("");
      setdescription("");
      setlocation("Remote");
      setsalary("Competitive");
      setjobtype("Full-time");
      setmodal(false);
    } catch (err) {
      console.error(err);
      alert("Error in adding");
    }
  }
  useEffect(() => {
    fetchApplications();
  }, []);

  async function fetchApplications() {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API}/models/recruiter/applications`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setapplications(data);
    setaccepted(data.filter((a) => a.status === "accepted").length);
    setrejected(data.filter((a) => a.status === "rejected").length);
  }
  async function updateStatus(id, status) {
    const token = localStorage.getItem("token");

    await fetch(`${API}/models/applications/${id}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });

    fetchApplications();
  }
  return (
    <>
      <header className="admin-header">
        <div className="header-left">
          <h1 className="header-title">Role-Based Auth System</h1>
          <span className="role-badge recruiter-badge">
            <img src={image3} alt="recruiter" className="badge-icon" />
            Recruiter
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
          <div>
            <h2 className="dashboard-title">Recruiter Dashboard</h2>
            <p className="dashboard-subtitle">
              Post jobs and manage applications
            </p>
          </div>
          <button className="post-job-btn" onClick={() => setmodal(true)}>
            <span className="plus-icon">+</span>
            Post New Job
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-header">
              <h3 className="stat-title">Total Jobs</h3>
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
            <p className="stat-detail">{applications.length} pending</p>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3 className="stat-title">Accepted</h3>
              <span className="stat-icon">✅</span>
            </div>
            <p className="stat-value">{accepted}</p>
            <p className="stat-detail">Approved candidates</p>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3 className="stat-title">Rejected</h3>
              <span className="stat-icon">❌</span>
            </div>
            <p className="stat-value">{rejected}</p>
            <p className="stat-detail">Declined applications</p>
          </div>
        </div>

        <div className="user-management-section">
          <div className="section-header">
            <h3 className="section-title">My Job Postings</h3>
            <p className="section-subtitle">
              Manage your active and past job listings
            </p>
          </div>

          {alljobs.length > 0 ? (
            <div className="table-container">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Location</th>
                    <th>Type</th>
                    <th>Salary</th>
                    <th>Posted</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {alljobs.map((job) => (
                    <tr key={job._id}>
                      <td>{job.jobsrole}</td>
                      <td>{job.location}</td>
                      <td>
                        <span className="job-type-badge">{job.jobtype}</span>
                      </td>
                      <td>{job.salary}</td>
                      <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => deletejob(job._id)}
                        >
                          <img src={image2} alt="delete" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <p>No jobs posted yet. Click "Post New Job" to get started.</p>
            </div>
          )}
        </div>

        <div className="user-management-section">
          <div className="section-header">
            <h3 className="section-title">Applications Received</h3>
            <p className="section-subtitle">
              Review and manage candidate applications
            </p>
          </div>
          <div className="table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Candidate Name</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="empty-row">
                      No applications yet.
                    </td>
                  </tr>
                ) : (
                  applications.map((app) => (
                    <tr key={app._id}>
                      <td>{app.jobId.jobsrole}</td>
                      <td>{app.candidateId.name}</td>
                      <td>{app.status}</td>
                      <td>
                        <button
                          onClick={() => updateStatus(app._id, "accepted")}
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateStatus(app._id, "rejected")}
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {modal && (
        <>
          <div className="modal-overlay" onClick={() => setmodal(false)}></div>
          <div className="modal-container">
            <div className="modal-content">
              <div className="modal-header">
                <div>
                  <h2 className="modal-title">Post a New Job</h2>
                  <p className="modal-subtitle">
                    Fill in the details to create a new job posting
                  </p>
                </div>
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setmodal(false)}
                >
                  ✖
                </button>
              </div>

              <form onSubmit={add} className="modal-form">
                <div className="form-group">
                  <label htmlFor="jobTitle" className="form-label">
                    Job Title
                  </label>
                  <input
                    id="jobTitle"
                    type="text"
                    className="form-input"
                    placeholder="e.g., Senior Software Engineer"
                    value={jobsrole}
                    onChange={(e) => setjobsrole(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="description" className="form-label">
                    Description
                  </label>
                  <textarea
                    id="description"
                    className="form-textarea"
                    placeholder="Describe the job responsibilities and requirements..."
                    value={description}
                    onChange={(e) => setdescription(e.target.value)}
                    rows="4"
                  ></textarea>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="location" className="form-label">
                      Location
                    </label>
                    <input
                      id="location"
                      type="text"
                      className="form-input"
                      value={location}
                      onChange={(e) => setlocation(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="salary" className="form-label">
                      Salary
                    </label>
                    <input
                      id="salary"
                      type="text"
                      className="form-input"
                      value={salary}
                      onChange={(e) => setsalary(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="jobType" className="form-label">
                    Job Type
                  </label>
                  <select
                    id="jobType"
                    className="form-select"
                    value={jobtype}
                    onChange={(e) => setjobtype(e.target.value)}
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>

                <button type="submit" className="modal-submit-btn">
                  Post Job
                </button>
              </form>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Recruiter;