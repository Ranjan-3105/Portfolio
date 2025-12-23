import Navbar from "./Sections/Navbar";
import Hero from "./Sections/Hero";
import About from "./Sections/About";
import Projects from "./Sections/Projects";
import Contact from "./Sections/Contact";

const App = () => {
  return (
     <div className="container mx-auto max-w-7xl">
      <Navbar />

      <div id="home">
        <Hero />
      </div>

      <div id="about">
        <About />
      </div>

      <div id="work">
        <Projects />
      </div>

      <div id="contact">
        <Contact />
      </div>
    </div>
  );
};

export default App;
