import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home, User, Bell, LogOut, Upload as UploadIcon,
  Plus, Pencil, Cake, GraduationCap, MapPin,
  Link, Share2, X
} from "lucide-react";

import profileImage from "../assets/profile.jpg.png";
import UploadPopup from "./UploadPopup";
import "./upload.css";

function Upload() {
  const navigate = useNavigate();

  const [showPopup, setShowPopup] = useState(false);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  function saveProject(project) {
    setProjects([...projects, project]);
  }

  return (
    <div className="upload-page">
      <div className="upload-navbar">
        <h2>Logo</h2>
        <div className="navbar-right">
          <button onClick={() => setShowPopup(true)}>
            <UploadIcon size={18} />
            Upload Your Works
          </button>
          <div className="navbar-profile">
            <div className="navbar-avatar">H</div>
            <span>Harish</span>
          </div>
        </div>
      </div>

      <div className="upload-layout">
        <div className="upload-sidebar">
          <button onClick={() => navigate("/home")}>
            <Home size={23} />
          </button>
          <button>
            <User size={23} />
            <span>Profile</span>
          </button>
          <button>
            <Bell size={23} />
          </button>
          <button className="logout-button" onClick={() => navigate("/")}>
            <LogOut size={23} />
          </button>
        </div>

        <div className="works-section">
          <div className="upload-tabs">
            <button className="active-tab">Works</button>
            <button>Digital Resume</button>
          </div>
          <div className="works-list">
            <div className="upload-box">
              <button onClick={() => setShowPopup(true)}>
                <Plus size={25} />
              </button>
            </div>
            {projects.map((project, index) => (
              <div
                className="project-card"
                key={index}
                onClick={() => setSelectedProject(project)}>
                <img src={project.image} alt={project.title} />
              </div>
            ))}
          </div>
        </div>

        <div className="profile-section">
          <div className="profile-card">
            <div className="profile-photo">
              <img
                src={profileImage}
                alt="Harish"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }} />
              <button type="button" aria-label="Edit profile photo" title="Edit">
                <Pencil size={15} />
              </button>
              <small>17/12/26 11:11am</small>
            </div>

            <div className="profile-details">
              <h3>HARISH</h3>
              <p>Student</p>
              <p>web development</p>
              <div className="profile-info">
                <p><Cake size={18} /> 22</p>
                <p><GraduationCap size={20} /> MCA</p>
                <p><User size={18} /> Area of interest</p>
                <small>Full stack development</small>
              </div>

              <div className="location-details">
                <div>
                  <b>Current location</b>
                  <p><MapPin size={16} /> karaikudi</p>
                </div>
                <div>
                  <b>Preferred Location</b>
                  <p>Madurai, Coimbatore, chennai</p>
                </div>
              </div>

              <div className="profile-actions">
                <button><User size={22} /> Resume</button>
                <button><Link size={22} /> Connect</button>
                <button><Share2 size={22} /> Share</button>
              </div>
            </div>
          </div>

          <button
            className="upload-works-button"
            onClick={() => setShowPopup(true)}>
            Upload Works
          </button>
        </div>
      </div>

      {showPopup && (
        <UploadPopup
          closePopup={() => setShowPopup(false)}
          saveProject={saveProject} />
      )}

      {selectedProject && (
        <div className="project-preview">
          <button
            className="preview-close"
            onClick={() => setSelectedProject(null)}>
            <X size={22} />
          </button>
          <img src={selectedProject.image} alt={selectedProject.title} />
          <div className="preview-details">
            <h3>{selectedProject.title}</h3>
            <p>Tools: {selectedProject.tools}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Upload;
