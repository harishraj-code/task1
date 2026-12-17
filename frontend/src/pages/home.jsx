import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home as HomeIcon,
  User,
  Bell,
  LogOut,
  Upload,
  Share2
} from "lucide-react";
import lowPolyImage from "../assets/low-poly-3d.png.png";
import profileImage from "../assets/profile.jpg.png";
import bannerImage from "../assets/banner.jpg.png";
import "./home.css";

function Home() {
  const navigate = useNavigate();

  const [showStream, setShowStream] = useState(false);
  const [showTools, setShowTools] = useState(false);

  const streamOptions = [
    "Graphic Designer",
    "UX/UI Designer",
    "3D Animator",
    "2D Animator",
    "Fullstack Developer",
    "VFX",
    "Gaming Design",
    "Interior Design",
    "All Courses"
  ];

  const toolOptions = [
    "Photoshop",
    "Illustrator",
    "Indesign",
    "Aftereffects",
    "3D Max",
    "MAYA",
    "Adobe XD"
  ];

  const news = [
    "Acme Technologies expands its engineering team in Chennai",
    "Northstar Studios announces new graduate design program",
    "Vertex Labs opens applications for software internships",
    "Brightwave Systems earns regional workplace award",
    "Summit Digital schedules its annual product showcase"
  ];

  const posts = [
    {
      name: "Kapil",
      description: "Creative projects, innovative ideas and professional work from our creative community.",
      tools: "Figma & Adobe Illustrator."
    }
  ];

  return (
    <div className="home-page">
      <header className="navbar">
        <h2>Logo</h2>
        <div className="navbar-right">
          <button onClick={() => navigate("/upload")}>
            <Upload size={18} />
            Upload Your Works
          </button>
          <div className="user-info">
            <div className="user-avatar">
              <img
                src={profileImage}
                alt="Harish"
                style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
            </div>
            <span>Harish</span>
          </div>
        </div>
      </header>

      <div className="home-layout">
        <aside className="sidebar">
          <button onClick={() => navigate("/home")}>
            <HomeIcon size={23} />
            <span>Home</span>
          </button>
          <button>
            <User size={23} />
            <span>Profile</span>
          </button>
          <button>
            <Bell size={23} />
          </button>
          <button className="logout" onClick={() => navigate("/")}>
            <LogOut size={23} />
          </button>
        </aside>

        <main className="main-content">
          <section className="banner" style={{ position: "relative" }}>
            <img
              src={bannerImage}
              alt=""
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover"
              }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <h1>Welcome to Our Creative Community!</h1>
              <p>Share your work. Explore creativity. Grow together.</p>
            </div>
            <div className="banner-dots" style={{ position: "relative", zIndex: 1 }}>
              ● ● ● ● ● ● ●
            </div>
          </section>

          <section className="filter-section">
            <div className="filter-buttons">
              <div className="dropdown">
                <button onClick={() => {
                  setShowStream(!showStream);
                  setShowTools(false);
                }}>
                  Stream ⌄
                </button>
                {showStream && (
                  <div className="dropdown-menu">
                    {streamOptions.map((item, index) => (
                      <p key={index} onClick={() => setShowStream(false)}>
                        {item}
                      </p>
                    ))}
                  </div>
                )}
              </div>
              <div className="dropdown">
                <button onClick={() => {
                  setShowTools(!showTools);
                  setShowStream(false);
                }}>
                  Tools ⌄
                </button>
                {showTools && (
                  <div className="dropdown-menu">
                    {toolOptions.map((item, index) => (
                      <p key={index} onClick={() => setShowTools(false)}>
                        {item}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="content-grid">
            <div className="profile-card">
              <div className="profile-image">
                <img
                  src={profileImage}
                  alt="Harish"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <h3>Harish</h3>
              <p>Fullstack Developer</p>
              <p>📍 Tamil Nadu, India</p>
              <button>Go to Profile</button>
            </div>

            <div className="posts-section">
              {posts.map((post, index) => (
                <div className="post-card" key={index}>
                  <div className="post-header">
                    <div className="post-avatar">U</div>
                    <div className="post-details">
                      <h3>{post.name}</h3>
                      <p>{post.description}</p>
                      <p>
                        <b>Tools Used:</b> {post.tools}
                      </p>
                    </div>
                    <button className="share-button">
                      <Share2 size={17} />
                      Share
                    </button>
                  </div>
                  <div className="post-image">
                    <img
                      src={lowPolyImage}
                      alt="Project Image"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="right-section">
              <div className="news-card">
                <h3>News</h3>
                {news.map((item, index) => (
                  <div className="news-item" key={index}>
                    <p>• {item}</p>
                    <small>3 hrs ago</small>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Home;
