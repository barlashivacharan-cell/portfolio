import ProjectCard from "../components/ProjectCard";
import "../styles/Projects.css";

function Projects() {
  return (
    <div className="projects">
      <h1>My Projects</h1>

      <div className="grid">

        <ProjectCard 
          title="Real Estate GUI"
          desc="User-friendly interface for managing real estate properties."
          link="https://github.com/your-username/project1"
        />

        <ProjectCard 
          title="Smart Parking System"
          desc="Real-time parking tracking with database integration."
          link="https://github.com/your-username/project2"
        />

      </div>
    </div>
  );
}

export default Projects;