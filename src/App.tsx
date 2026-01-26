import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Achievements from './components/Achievements';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="bg-spider-light min-h-screen text-spider-dark selection:bg-spider-red selection:text-white relative">
      <CustomCursor />

      <Navbar />
      <Hero />
      <Achievements />
      <Experience />
      <Projects />
      <Contact />

      <footer className="bg-spider-dark text-white py-8 text-center">
        <p className="font-comic tracking-wide">
          © {new Date().getFullYear()} SPIDER-DEV. WITH GREAT POWER COMES GREAT CODE.
        </p>
      </footer>
    </div>
  );
}

export default App;
