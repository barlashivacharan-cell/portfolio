import "../styles/Home.css";

function Home() {
  return (
    <div className="home">

      <div className="hero">
        <img 
          src="https://via.placeholder.com/150" 
          alt="profile"
        />

        <div>
          <h1>B Shiva Charan</h1>
          <p>Data Science Enthusiast | Software Developer</p>
        </div>
      </div>

      <section>
        <h2>About Me</h2>
        <p>
          I am a Computer Science student passionate about Data Science,
          Machine Learning and building impactful software solutions.
        </p>
      </section>

      <section>
        <h2>Research Interests</h2>
        <p>Data Science, Machine Learning, Systems Design</p>
      </section>

      <section>
        <h2>Personal Details</h2>
        <p>📞 8520065425</p>
        <p>📧 barlashivacharan@gmail.com</p>
        <p>🎓 se23umcs008@mahindrauniversity.edu.in</p>
      </section>

      <section>
        <h2>Skills</h2>
        <div className="skills">
          <span>Python</span>
          <span>SQL</span>
          <span>C</span>
          <span>Linux</span>
          <span>Data Analysis</span>
        </div>
      </section>

    </div>
  );
}

export default Home;