import cv from '../data/cv.json';

const Contact = () => {
    const { contact } = cv.personal;

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <h2 className="section-title">Contacto</h2>

                <div className="contact-content">
                    <p className="contact-text">
                        ¿Interesado en colaborar o tienes alguna pregunta?
                        <br />
                        No dudes en contactarme.
                    </p>

                    <div className="contact-links">
                        <a href={`mailto:${contact.email}`} className="contact-item">
                            <span className="label">Email</span>
                            <span className="value">{contact.email}</span>
                        </a>

                        <a href={`tel:${contact.phone.replace(/\D/g, '')}`} className="contact-item">
                            <span className="label">Teléfono</span>
                            <span className="value">{contact.phone}</span>
                        </a>

                        <div className="social-links">
                            <a href={cv.personal.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline">LinkedIn</a>
                            <a href={cv.personal.social.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">GitHub</a>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .contact-section {
          padding-bottom: 6rem;
        }

        .contact-content {
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
          background: linear-gradient(180deg, rgba(26, 26, 26, 0.5) 0%, rgba(10, 10, 10, 0) 100%);
          padding: 3rem;
          border-radius: var(--radius-lg);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .contact-text {
          font-size: 1.1rem;
          color: var(--text-secondary);
          margin-bottom: 3rem;
        }

        .contact-links {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          align-items: center;
        }

        .contact-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          transition: transform 0.3s ease;
        }

        .contact-item:hover {
          transform: scale(1.05);
        }

        .contact-item .label {
          font-size: 0.8rem;
          color: var(--accent);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .contact-item .value {
          font-size: 1.5rem;
          color: var(--text-primary);
          font-weight: 600;
        }

        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
      `}</style>
        </section>
    );
};

export default Contact;
