import { useState, useEffect } from "react";
import image4 from "../assets/image4.png";

function Canditate() {
  const [name, setname] = useState("");
  const [bio, setbio] = useState("");
  const [skills, setskills] = useState("");
  const [experience, setexperience] = useState("");
  const [profile, setprofile] = useState(false);
  const [modal, setmodal] = useState(false);
  const [applicationsList, setApplicationsList] = useState([]);
  const [selectedjob, setselectedjob] = useState(null);
  const [alljobs, setalljobs] = useState([]);
  const [currentname, setcurrentname] = useState("");
  const [currentemail, setcurrentemail] = useState("");
  const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  useEffect(() => {
    fetchNameEmail();
  }, []);

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    fetchMyApplications();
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

  async function updateProfile() {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/auth/updateProfile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          bio,
          skills,
          experience,
        }),
      });

      if (!res.ok) throw new Error("Profile update failed");
      const data = await res.json();
      alert("Profile updated successfully");
      setprofile(false);
      setcurrentname(data.name);
    } catch (error) {
      console.error(error);
      alert("Error updating profile");
    }
  }

  async function fetchMyApplications() {
    try{
    const token = localStorage.getItem("token");
    const res = await fetch(`${API}/models/myapplications`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) {
      setApplicationsList([]);
      return;
    }
    const data = await res.json();
    setApplicationsList(data);
  }catch (error) {
    console.error(error);
    setApplicationsList([]);  
  }
}

  async function submitApplication() {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/models/apply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          jobId: selectedjob._id,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.message);
        return;
      }

      alert("Application submitted successfully");
      setmodal(false);
      fetchMyApplications();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <header className="admin-header">
        <div className="header-left">
          <h1 className="header-title">Role-Based Auth System</h1>
          <span className="role-badge candidate-badge">
            <img src={image4} alt="candidate" className="badge-icon" />
            Candidate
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
            <h2 className="dashboard-title">Candidate Dashboard</h2>
            <p className="dashboard-subtitle">
              Browse jobs and manage your applications
            </p>
          </div>
          <button className="post-job-btn" onClick={() => setprofile(true)}>
            <span className="user-icon">👤</span>
            Edit Profile
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-header">
              <h3 className="stat-title">Available Jobs</h3>
              <span className="stat-icon">💼</span>
            </div>
            <p className="stat-value">{alljobs.length}</p>
            <p className="stat-detail">Active job listings</p>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3 className="stat-title">Applications</h3>
              <span className="stat-icon">📄</span>
            </div>
            <p className="stat-value">{applicationsList.length}</p>
            <p className="stat-detail">
              {
                applicationsList.filter((app) => app.status === "pending")
                  .length
              }{" "}
              pending
            </p>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3 className="stat-title">Accepted</h3>
              <span className="stat-icon">✅</span>
            </div>
            <p className="stat-value">
              {
                applicationsList.filter((app) => app.status === "accepted")
                  .length
              }
            </p>
            <p className="stat-detail">Successful applications</p>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3 className="stat-title">Rejected</h3>
              <span className="stat-icon">❌</span>
            </div>
            <p className="stat-value">
              {
                applicationsList.filter((app) => app.status === "rejected")
                  .length
              }
            </p>
            <p className="stat-detail">Declined applications</p>
          </div>
        </div>

        <div className="user-management-section">
          <div className="section-header">
            <h3 className="section-title">Available Jobs</h3>
            <p className="section-subtitle">
              Browse and apply for open positions
            </p>
          </div>

          <div className="jobs-list">
            {alljobs.map((job) => {
             const alreadyApplied = applicationsList.some(
                (app) => app.jobId && app.jobId._id === job._id
              );
              return (
                <div key={job._id} className="job-card">
                  <div className="job-header">
                    <h4 className="job-title">{job.jobsrole}</h4>
                    {alreadyApplied && (
                      <span className="applied-badge">Applied</span>
                    )}
                  </div>
                  <div className="job-meta">
                    <span className="job-meta-item">
                      <span className="meta-icon">👤</span>
                      {currentname}
                    </span>
                    <span className="job-meta-item">
                      <span className="meta-icon">📍</span>
                      {job.location}
                    </span>
                    <span className="job-meta-item">
                      <span className="meta-icon">💰</span>
                      {job.salary}
                    </span>
                    <span className="job-type-badge-inline">{job.jobtype}</span>
                  </div>
                  <button
                    className={`apply-btn ${alreadyApplied ? "applied" : ""}`}
                    disabled={alreadyApplied}
                    onClick={() => {
                      setselectedjob(job);
                      setmodal(true);
                    }}
                  >
                    {alreadyApplied ? "Applied" : "Apply Now"}
                  </button>
                  <p className="job-description">{job.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="user-management-section">
          <div className="section-header">
            <h3 className="section-title">My Applications</h3>
            <p className="section-subtitle">
              Track the status of your job applications
            </p>
          </div>

          <div className="table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Status</th>
                  <th>Applied Date</th>
                </tr>
              </thead>
              <tbody>
                {applicationsList.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="empty-row">
                      No applications yet.
                    </td>
                  </tr>
                ) : (
                  applicationsList.map((app, index) => (
                    <tr key={index}>
                      <td>{app.jobId.jobsrole}</td>
                      <td>
                        <span className={`status-badge ${app.status}-status`}>
                          {app.status === "accepted" && "✓ "}
                          {app.status === "rejected" && "✗ "}
                          {app.status.charAt(0).toUpperCase() +
                            app.status.slice(1)}
                        </span>
                      </td>
                      <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      {profile && (
        <>
          <div
            className="modal-overlay"
            onClick={() => setprofile(false)}
          ></div>
          <div className="modal-container">
            <div className="modal-content">
              <div className="modal-header">
                <div>
                  <h2 className="modal-title">Edit Your Profile</h2>
                  <p className="modal-subtitle">
                    Update your profile information to attract recruiters
                  </p>
                </div>
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setprofile(false)}
                >
                  ✖
                </button>
              </div>

              <div className="modal-form">
                <div className="form-group">
                  <label htmlFor="fullName" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    className="form-input"
                    value={name}
                    placeholder="Enter your name"
                    onChange={(e) => setname(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="bio" className="form-label">
                    Bio
                  </label>
                  <textarea
                    id="bio"
                    className="form-textarea"
                    value={bio}
                    placeholder="Tell us about yourself..."
                    onChange={(e) => setbio(e.target.value)}
                    rows="4"
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="skills" className="form-label">
                    Skills
                  </label>
                  <input
                    id="skills"
                    type="text"
                    className="form-input"
                    value={skills}
                    placeholder="e.g., Javascript, React, Node.js"
                    onChange={(e) => setskills(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="experience" className="form-label">
                    Years of Experience
                  </label>
                  <input
                    id="experience"
                    type="number"
                    className="form-input"
                    value={experience}
                    placeholder="e.g., 3 years"
                    onChange={(e) => setexperience(e.target.value)}
                  />
                </div>

                <button className="modal-submit-btn" onClick={updateProfile}>
                  Update Profile
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {modal && selectedjob && (
        <>
          <div className="modal-overlay" onClick={() => setmodal(false)}></div>
          <div className="modal-container small-modal">
            <div className="modal-content">
              <div className="modal-header">
                <div>
                  <h2 className="modal-title">
                    Apply for {selectedjob.jobsrole}
                  </h2>
                  <p className="modal-subtitle">
                    Submit your application for this position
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

              <div className="modal-form">
                <div className="form-group">
                  <label htmlFor="coverLetter" className="form-label">
                    Cover Letter (Optional)
                  </label>
                  <textarea
                    id="coverLetter"
                    className="form-textarea"
                    rows="4"
                    placeholder="Tell the recruiter why you're a great fit for this role..."
                  ></textarea>
                </div>

                <button
                  className="modal-submit-btn"
                  onClick={submitApplication}
                >
                  Submit Application
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Canditate;
