export const Research = () => (
  <section className="section-wrap" id="research">
    <div className="section-inner-narrow">
      <h1 className="section-title">Research</h1>
      <article className="research-entry">
        <h2>Can PhIDO reproduce published photonic devices?</h2>
        <p className="research-meta">Joyce Poon Group · University of Toronto · 2026–present</p>
        <p>
          PhIDO translates a description of a photonic circuit into a chip layout.
          I built a benchmark to check whether the resulting devices meet the
          specifications in papers and foundry data sheets. Across 41 runs with
          seven language models, the designs passed 33% of 144 performance checks.
        </p>
        <p>
          I also integrated GDSFactory+ routing engines into PhIDO. In a controlled
          comparison, the router connected all 10 nets, up from six. I presented
          the routing results at UnERD 2026.
        </p>
      </article>
      <article className="research-entry">
        <h2>Silicon photonic test structures</h2>
        <p className="research-meta">Joyce Poon Group · University of Toronto · 2026–present</p>
        <p>
          I’m preparing layouts for tapeout on AMF’s SiPhab HP (300LSOI) process.
          The test structures include grating couplers, waveguides of different
          lengths, PN junctions and multimode interferometers.
        </p>
        <a href="#projects">Grating coupler project &rarr;</a>
      </article>
      <article className="research-entry">
        <h2>Estimating stroke volume from body motion</h2>
        <p className="research-meta">Mount Sinai Hospital · Dr. Isaac Sung Jae Chang · Summer 2026</p>
        <p>
          Each heartbeat produces small movements that a ballistocardiogram records.
          I wrote Python algorithms to estimate how much blood the heart pumps per
          beat from those signals. On data from 60 participants, including people
          with heart failure, the estimates were more reliable than those based
          on peak amplitude. I presented this work at UnERD 2026.
        </p>
      </article>
    </div>
  </section>
);
