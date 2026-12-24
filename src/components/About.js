import { Gallery } from "./Gallery";

export const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="section-inner-wide about-layout">
        <div className="about-copy">
          <h2 className="section-title">About</h2>
          <p>
            I'm a third year engineering student having fun with photonics. Currently working with the Joyce Poon group in <b>photonic integrated circuit</b> (PIC) design acceleration. We're developing tooling for fab-ready agentic chip design.
            
            In PIC design, I've worked on benchmarking agentic design frameworks and creating agent-friendly tools for layout. Most recently I contributed grating coupler, MMI cutback, and ring test structures to an AMF tapeout. Currently experimenting with the design and optimization of a dual layer, broad band grating coupler.
          </p>
          <p>
            Outside of photonics, I'm interested in quantum computing. I audited CSC2332 (Introduction to Quantum Algorithms). I have experience with embedded programming and hardware through UTBIOME's microfluidic droplet generator team.
          </p>
          <p>
            Outside engineering and academics, I enjoy running, hiking, and recently rock climbing. Feel free to <a href="mailto:pranav.upreti@mail.utoronto.ca">reach out!</a>
          </p>
        </div>
        <Gallery />
      </div>
    </section>
  );
}

export default About;
