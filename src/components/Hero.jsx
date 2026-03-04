import cv from '../data/cv.json';

const Hero = () => {
    const { name, roles, summary } = cv.personal;

    return (
        <section id="hero" className="hero">
            <div className="container hero-content">
                <h2 className="greeting">Hola, soy</h2>
                <h1 className="name">{name}</h1>
                <div className="roles">
                    {roles.map((role, index) => (
                        <span key={index} className="role-item">
                            {role}
                            {index < roles.length - 1 && <span className="separator"> | </span>}
                        </span>
                    ))}
                </div>
                <p className="summary">{summary}</p>

                <div className="cta-group">
                    <a href="#projects" className="btn btn-primary">Ver Proyectos2</a>
                    <a href="#contact" className="btn btn-outline">Contactar</a>
                </div>
            </div>

            <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding-top: 80px; /* Offset for fixed header */
        }

        .greeting {
          color: var(--text-secondary);
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .name {
          font-size: 4rem;
          font-weight: 800;
          margin-bottom: 1rem;
          background: linear-gradient(to right, #fff, #a0a0a0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .roles {
          font-size: 1.25rem;
          color: var(--accent);
          margin-bottom: 2rem;
        }

        .separator {
          color: var(--text-secondary);
          margin: 0 0.5rem;
        }

        .summary {
          max-width: 700px;
          margin: 0 auto 2.5rem;
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .cta-group {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }

        .btn-primary {
          background: var(--accent);
          color: var(--bg-primary);
          border: 2px solid var(--accent);
        }

        .btn-primary:hover {
          background: transparent;
          color: var(--accent);
        }

        .btn-outline {
          border: 2px solid var(--text-secondary);
          color: var(--text-secondary);
        }

        .btn-outline:hover {
          border-color: var(--text-primary);
          color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .name {
            font-size: 2.5rem;
          }
          .roles {
            font-size: 1rem;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
          }
          .separator {
            display: none;
          }
        }
      `}</style>
        </section>
    );
};

export default Hero;
