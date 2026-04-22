import "../styles/Home.css";

function Home() {
  return (
    <div className="container">

      {/* HERO */}
      <div className="hero">
        <img src="https://via.placeholder.com/140" alt="profile" />

        <div>
          <h1>B Shiva Charan</h1>
          <h3>Data Science | Software Developer</h3>

          <div className="buttons">
            <a href="mailto:barlashivacharan@gmail.com" className="btn1">
              Contact Me
            </a>

            <a href="/resume.pdf" download className="btn2">
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* EDUCATION */}
      <h2>Education</h2>
      <div className="card">
        <p><b>B.Tech (CSE)</b> - Mahindra University</p>
        <p>CGPA: 6.1</p>
        <p><b>Intermediate</b> - Sri Abhida College - 93%</p>
        <p><b>10th</b> - Sri Chaitanya School - 10/10</p>
      </div>

      {/* PROJECTS */}
      <h2>Projects</h2>
      <div className="grid">

        <div className="card">
          <h3>Real Estate GUI</h3>
          <p>Developed a GUI for managing real estate properties.</p>
        </div>

        <div className="card">
          <h3>Smart Parking System</h3>
          <p>Real-time parking tracking with database integration.</p>
        </div>

      </div>

      {/* SKILLS */}
      <h2>Skills</h2>
      <div className="skills">
        <span>Python</span>
        <span>SQL</span>
        <span>C</span>
        <span>Linux</span>
        <span>Data Analysis</span>
      </div>

      {/* INTERNSHIP */}
      <h2>Internships</h2>
      <div className="card">
        <p>IBM Data Science Training</p>
        <p>IBM Python for Data Science</p>
      </div>

      {/* ACHIEVEMENTS */}
      <h2>Awards & Achievements</h2>
      <div className="card">
        <p>Black Belt Dan-3 in Taekwondo</p>
        <p>State & National Level Athlete</p>
        <p>Certified National Referee</p>
      </div>

      {/* CONTACT */}
      <h2>Contact</h2>
      <div className="card">
        <p>📞 8520065425</p>
        <p>📧 barlashivacharan@gmail.com</p>
        <p>🎓 se23umcs008@mahindrauniversity.edu.in</p>
      </div>

    </div>
  );
}

export default Home;