import cv from '../data/cv.json';

const Projects = () => {
    const { projects } = cv;

    return (
        <section id="projects">
            <h2 className="section-title">Proyectos</h2>
            <div className="projects-grid">
                {projects.map((project, index) => (
                    <article key={index} className="project-card card">
                        <div className="card-header">
                            <span className="category">{project.category}</span>
                            <h3 className="project-name">{project.name}</h3>
                        </div>

                        <div className="card-links">
                            {project.url && (
                                <a href={project.url} target="_blank" rel="noopener noreferrer" className="link-item">
                                    <span>Ver Demo</span>
                                    <span className="arrow">→</span>
                                </a>
                            )}
                            {project.repo && (
                                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link-item">
                                    <span>Código</span>
                                    <span className="arrow">↗</span>
                                </a>
                            )}
                        </div>
                    </article>
                ))}
            </div>

            <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
        }

        .project-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 200px;
        }

        .card-header {
          margin-bottom: 2rem;
        }

        .category {
          font-size: 0.8rem;
          text-transform: uppercase;
          color: var(--accent);
          letter-spacing: 1px;
          margin-bottom: 0.5rem;
          display: block;
        }

        .project-name {
          font-size: 1.5rem;
          font-weight: 600;
        }

        .card-links {
          display: flex;
          gap: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 1rem;
        }

        .link-item {
          font-size: 0.9rem;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .link-item:hover {
          color: var(--accent);
        }

        .arrow {
          transition: transform 0.2s ease;
        }

        .link-item:hover .arrow {
          transform: translateX(3px) translateY(-3px);
        }
      `}</style>
        </section>
    );
};

export default Projects;
