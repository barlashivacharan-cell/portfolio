function ProjectCard({ title, desc, link }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{desc}</p>
      <a href={link} target="_blank">View Code</a>
    </div>
  );
}

export default ProjectCard;