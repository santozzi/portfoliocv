import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Courses from './components/Courses';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        
        <Hero />
        <Projects />
        <Courses />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer>
        <div className="container" style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <p>&copy; {new Date().getFullYear()} Sergio Antozzi. Built with React & Vite.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
