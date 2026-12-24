import { useState } from "react";

const roles = [
  {
    name: "Joyce Poon Group",
    title: "Undergraduate Researcher",
    date: "Feb 2026 – present",
    notes: [
      "Developed photonic test-structure layouts for tapeout: grating couplers, waveguide cutback, directional couplers, and multimode interferometers (MMIs) on AMF’s SiPhab HP (300LSOI)",
      "Developed a device-replication for PhIDO, extracting PIC parameters and performance targets from papers to evaluate simulated designs against published results",
      "Benchmarked 7 LLMs across 41 runs in PhIDO, an agentic photonic integrated circuit (PIC) design framework, evaluating design performance across open-weight and frontier models",
    ],
  },
  {
    name: "Mount Sinai Hospital",
    title: "Algorithm Developer",
    date: "May – Aug 2026",
    notes: [
      "Developed Python signal-processing algorithms to estimate stroke volume noninvasively from ballistocardiogram signals, supporting biomedical engineering research into alternatives to right heart catheterization",
      "Validated on 60 participants, including heart-failure patients, demonstrating improved reliability over amplitude-peak-based algorithms.",
    ],
  },
  {
    name: "UTBIOME",
    title: "Embedded Programmer",
    date: "Nov 2025 – Aug 2026",
    notes: [
      "Built a $200 prototype as a lower-cost alternative to $10,000 commercial systems, integrating PCB design, soldering, and CAD",
      "Developed C++ motor-control code for an Arduino Nano implementing the interface to the prototype’s centrifuge motor",
    ],
  },
  {
    name: "NRGHacks",
    title: "Co-founder, Organizer & Judge",
    date: "Aug – Nov 2023",
    notes: [
      "Co-founded an annual interschool hackathon with 100+ attendees, leading a team of 7 students to prepare workshops and logistics and managing a budget of approximately $1,000. Returned to judge the year after.",
    ],
  },
];

export const Experience = () => {
  const [role, setRole] = useState(roles[0]);

  return (
    <section className="section-wrap" id="experience">
      <div className="section-inner-narrow">
        {/* <p className="section-kicker">Experience</p> */}
        <h2 className="section-title">Where I've Worked</h2>
        <div className="work-layout">
          <div className="work-list" role="group" aria-label="Choose an organization">
            {roles.map((item) => (
              <button key={item.name} type="button" aria-pressed={role === item}
                aria-controls="work-details" onClick={() => setRole(item)}>
                {item.name}
              </button>
            ))}
          </div>
          <div id="work-details" aria-live="polite" aria-atomic="true">
            <h3>{role.title} <span>@ {role.name}</span></h3>
            <p>{role.date}</p>
            <ul>{role.notes.map(note => <li key={note}>{note}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
};
