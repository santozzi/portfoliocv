import cv from '../data/cv.json';

const Courses = () => {
  const { total, platforms, topics, description } = cv.courses;

  return (
    <section id="courses" className="courses-section">
      <div className="parallax-bg"></div>
      <div className="overlay"></div>

      <div className="container content-wrapper">
        <h2 className="section-title">Formación Continua</h2>

        <div className="stats-container">
          <div className="counter-card">
            <span className="number">{total}+</span>
            <span className="label">Cursos Completados</span>
            <p className="description">{description}</p>
          </div>

          <div className="details-card">
            <h3 className="card-title">Plataformas</h3>
            <div className="tags-list">
              {platforms.map((platform, idx) => (
                <span key={idx} className="tag platform-tag">{platform}</span>
              ))}
            </div>

            <h3 className="card-title" style={{ marginTop: '1.5rem' }}>Tecnologías y Temas</h3>
            <div className="tags-list">
              {topics.map((topic, idx) => (
                <span key={idx} className="tag topic-tag">{topic}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .courses-section {
          position: relative;
          padding: 8rem 0;
          overflow: hidden;
          width: 100vw;
          max-width: 100vw;
          left: 50%;
          right: 50%;
          margin-left: -50vw;
          margin-right: -50vw;
          margin-top: 4rem; /* Increased vertical spacing for visual break */
          margin-bottom: 4rem;
        }

        /* Parallax Background */
        .parallax-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'); /* Technology/Cyberpunk Image */
          background-attachment: fixed;
          background-position: center;
          background-repeat: no-repeat;
          background-size: cover;
          z-index: 0;
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to right, 
            rgba(10, 10, 10, 0.95) 0%, 
            rgba(10, 10, 10, 0.7) 100%
          );
          z-index: 1;
        }

        /* Content */
        .content-wrapper {
          position: relative;
          z-index: 2;
        }

        .stats-container {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 4rem;
          align-items: center;
        }

        .counter-card {
          text-align: center;
          padding: 3rem 2rem;
          background: rgba(10, 10, 10, 0.6);
          border: 1px solid rgba(0, 243, 255, 0.3);
          border-radius: var(--radius-lg);
          backdrop-filter: blur(10px);
          box-shadow: 0 0 40px rgba(0, 243, 255, 0.1);
        }

        .number {
          font-size: 7rem;
          font-weight: 800;
          color: var(--accent);
          line-height: 1;
          display: block;
          text-shadow: 0 0 30px rgba(0, 243, 255, 0.6);
          margin-bottom: 0.5rem;
        }

        .label {
          font-size: 1.5rem;
          text-transform: uppercase;
          letter-spacing: 3px;
          color: var(--text-primary);
          display: block;
          margin-bottom: 1.5rem;
          font-weight: 600;
        }

        .description {
          color: var(--text-secondary);
          font-style: italic;
          font-size: 1.1rem;
        }

        .details-card {
          padding: 2rem;
        }

        .card-title {
          font-size: 1.3rem;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .card-title::before {
          content: '';
          width: 20px;
          height: 2px;
          background: var(--accent);
          display: block;
        }

        .tags-list {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .tag {
          padding: 0.6rem 1.2rem;
          font-size: 0.95rem;
          border-radius: 4px; /* More angular/tech look */
          transition: all 0.3s ease;
        }

        .tag.platform-tag {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
        }

        .tag.platform-tag:hover {
          background: rgba(255, 255, 255, 0.1);
          color: var(--text-primary);
        }

        .tag.topic-tag {
          border: 1px solid rgba(0, 243, 255, 0.3);
          color: var(--accent);
          background: rgba(0, 243, 255, 0.05);
        }
        
        .tag.topic-tag:hover {
          box-shadow: 0 0 15px rgba(0, 243, 255, 0.2);
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .stats-container {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .number {
            font-size: 5rem;
          }
          
          .courses-section {
            padding: 4rem 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Courses;
