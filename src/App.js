import { useLayoutEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { NavBar } from "./components/NavBar";
import { Banner } from "./components/Banner";
import About from "./components/About";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Research } from "./components/Research";
import { Footer } from "./components/Footer";

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const research = hash === "#research" || hash === "#publications";
  const projects = hash === "#projects";

  useLayoutEffect(() => {
    const navigate = () => setHash(window.location.hash);
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  useLayoutEffect(() => {
    const page = research ? "Research" : projects ? "Projects" : "";
    document.title = page ? page + " | Pranav Upreti" : "Pranav Upreti";
    // A home section may have been unmounted when the browser followed its link.
    if (page || hash === "#home" || !hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, research, projects]);

  return (
    <div className="App">
      <NavBar active={research ? "#research" : hash} />
      <main>
        {research ? <Research /> : projects ? <Projects /> : (
          <>
            <Banner />
            <About />
            <Experience />
            <Skills />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
