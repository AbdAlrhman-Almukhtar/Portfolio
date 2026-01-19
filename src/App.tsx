import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-spider-light min-h-screen text-spider-dark">
      <Navbar />
      <Hero />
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
