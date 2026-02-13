import cv from '../data/cv.json';

const Experience = () => {
    const { experience, teaching, education } = cv;

    const TimelineItem = ({ title, subtitle, period, description }) => (
        <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
                <span className="period">{period}</span>
                <h3 className="item-title">{title}</h3>
                <h4 className="item-subtitle">{subtitle}</h4>
                {description && <p className="item-description">{description}</p>}
            </div>
        </div>
    );

    return (
        <section id="experience">
            <h2 className="section-title">Trayectoria</h2>

            <div className="experience-grid">
                <div className="column">
                    <h3 className="column-title">Experiencia Laboral</h3>
                    <div className="timeline">
                        {experience.map((job, index) => (
                            <TimelineItem
                                key={index}
                                title={job.role}
                                subtitle={job.company}
                                period={job.period}
                                description={job.description}
                            />
                        ))}
                    </div>

                    <h3 className="column-title" style={{ marginTop: '3rem' }}>Docencia</h3>
                    <div className="timeline">
                        {teaching.map((job, index) => (
                            <TimelineItem
                                key={index}
                                title={job.subject}
                                subtitle={job.institution}
                                period={job.period}
                                description={job.details}
                            />
                        ))}
                    </div>
                </div>

                <div className="column">
                    <h3 className="column-title">Educación</h3>
                    <div className="timeline">
                        {education.map((edu, index) => (
                            <TimelineItem
                                key={index}
                                title={edu.title}
                                subtitle={edu.institution}
                                period={edu.period !== "N/A" ? edu.period : ""}
                                description={edu.status}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        .experience-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
        }

        .column-title {
          font-size: 1.5rem;
          margin-bottom: 2rem;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .column-title::before {
          content: '';
          display: block;
          width: 8px;
          height: 8px;
          background: var(--accent);
          border-radius: 50%;
        }

        .timeline {
          border-left: 2px solid rgba(255, 255, 255, 0.1);
          padding-left: 2rem;
        }

        .timeline-item {
          position: relative;
          margin-bottom: 3rem;
        }

        .timeline-marker {
          position: absolute;
          left: -2.6rem;
          top: 0.5rem;
          width: 20px;
          height: 20px;
          background: var(--bg-primary);
          border: 2px solid var(--accent);
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(0, 243, 255, 0.2);
        }

        .period {
          font-size: 0.85rem;
          color: var(--accent);
          font-family: monospace;
          margin-bottom: 0.5rem;
          display: block;
        }

        .item-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.2rem;
        }

        .item-subtitle {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 0.8rem;
          font-weight: 400;
        }

        .item-description {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        @media (max-width: 768px) {
          .experience-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
        </section>
    );
};

export default Experience;
