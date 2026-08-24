import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import InteractiveTool from './components/InteractiveTool';
import Projects from './components/Projects';
// import Certifications from './components/Certifications';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-(--bg) min-h-screen text-(--ink) relative selection:bg-(--ink) selection:text-(--bg)">
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <InteractiveTool />
        <Projects />
        {/* <Certifications /> */}
        <Testimonials />
        <Contact />
      </main>

      <footer className="py-12 border-t border-(--border) bg-(--bg) relative z-10">
        <div className="max-w-6xl mx-auto px-6 text-center mt-6 pt-6 border-t border-(--border)">
          <p className="text-[10px] text-(--muted) uppercase tracking-widest font-mono">
            &copy; {new Date().getFullYear()} Success Gurung. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
