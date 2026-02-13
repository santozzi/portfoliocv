import cv from '../data/cv.json';

const Skills = () => {
    const { skills } = cv;
    const categories = Object.keys(skills);

    const formatTitle = (title) => {
        return title.charAt(0).toUpperCase() + title.slice(1);
    };

    return (
        <section id="skills">
            <h2 className="section-title">Habilidades</h2>
            <div className="skills-container">
                {categories.map((category) => (
                    <div key={category} className="skill-group card">
                        <h3 className="group-title">{formatTitle(category)}</h3>
                        <div className="skill-tags">
                            {skills[category].map((skill, index) => (
                                <span key={index} className="tag">{skill}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        .skills-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .group-title {
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
          border-bottom: 2px solid rgba(0, 243, 255, 0.2);
          padding-bottom: 0.5rem;
          display: inline-block;
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
        }

        .tag {
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          font-size: 0.9rem;
          color: var(--text-secondary);
          transition: all 0.3s ease;
        }

        .tag:hover {
          border-color: var(--accent);
          color: var(--accent);
          background: rgba(0, 243, 255, 0.05);
          transform: translateY(-2px);
        }
      `}</style>
        </section>
    );
};

export default Skills;
