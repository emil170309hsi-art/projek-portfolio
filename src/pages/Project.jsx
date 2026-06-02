import projects from "../data/projects";
import "../styles/project.css";
import img1 from "../image/project-card-1.svg";
import img2 from "../image/project-card-2.svg";
import img3 from "../image/project-card-3.svg";

const projectImages = [img1, img2, img3];

function ProjectCard({ project, index }) {
  const hasLink = project.link !== undefined;
  return (
    <div className="project-card">
      <img src={projectImages[index]} alt={project.title} className="project-card-image" />
      <div className="project-card-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-card-tags">
          <span className="project-tag">{project.category}</span>
        </div>
        <div className="project-card-actions">
          {hasLink ? (
            <a
              href={project.link || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-small"
            >
              Click
            </a>
          ) : (
            <a
              href={project.videoUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-small"
            >
              Video
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function Project() {
  return (
    <section className="project">
      <div className="container">
        <h2 className="section-title">My Projects</h2>

        <div className="category">
          <h3 className="category-title">IT</h3>
          <div className="project-grid">
            {projects.it.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Project;
