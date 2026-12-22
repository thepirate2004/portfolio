const experiences = [
  {
    period: "FEB 2026 — JUN 2026",
    type: "PART-TIME · REMOTE",
    role: "Developer",
    company: "Advisor X",
    location: "Kerala, India",
    description: "Contributed to application development and maintenance, working with the team to deliver features and improve application quality.",
    responsibilities: [
      "Built and maintained application features",
      "Collaborated with team members on scalable solutions",
      "Improved performance and resolved bugs"
    ]
  },
  {
    period: "MAR 2026 — JUN 2026",
    type: "INTERNSHIP · REMOTE",
    role: "Flutter Development Intern",
    company: "Xavirgin.com",
    location: "Kerala, India",
    description: "Worked on Flutter development as part of the mobile application team, contributing to development activities and collaborating remotely.",
    responsibilities: [
      "Flutter application development",
      "GitHub-based collaboration and development workflow",
      "Team coordination and technical collaboration"
    ],
    progression: {
      period: "APR 2026 — JUN 2026",
      role: "Flutter Team Lead",
      description: "Took on team-lead responsibilities alongside Flutter development, supporting team coordination and leadership."
    }
  },
  {
    period: "ONGOING",
    type: "FOUNDER-LED INITIATIVE",
    role: "Founder & Lead",
    company: "HEXVAULT",
    location: "Independent · Kerala, India",
    description: "Leading HEXVAULT, an independent, unincorporated software initiative focused on building practical digital products and software solutions.",
    responsibilities: [
      "Product direction, planning and software development",
      "Coordinating contributors and development activities",
      "Building and overseeing Mint.Hex, Dine.Hex, Workforce OS and Gym.Hex"
    ]
  }
];

export default function ExperiencePage() {
  return (
    <section id="experience" className="route-page home-section reveal-on-scroll">
      <header className="page-intro">
        <span className="section-label">EXPERIENCE / THE JOURNEY</span>
        <h2 className="section-title"><span className="glitch-line glitch-light" data-text="Learning through">Learning through</span><br/><span className="glitch-line" data-text="building and leading.">building and leading.</span></h2>
        <p>My experience combines hands-on software development, team leadership and building products through an independent software initiative.</p>
      </header>

      <div className="experience-timeline">
        {experiences.map((item, index) => (
          <article className="experience-item" key={`${item.company}-${item.role}`}>
            <div className="timeline-marker">0{index + 1}</div>
            <div className="experience-content">
              <div className="experience-meta">
                <span className="section-label">{item.period}</span>
                <span className="experience-type">{item.type}</span>
              </div>
              <h2 className="glitch-sub" data-text={item.role}>{item.role}</h2>
              <h3 className="glitch-sub" data-text={`${item.company} · ${item.location}`}>{item.company} <span className="experience-location">· {item.location}</span></h3>
              <p>{item.description}</p>
              <ul className="experience-responsibilities">
                {item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
              </ul>
              {item.progression && (
                <div className="experience-progression">
                  <span className="section-label">ROLE PROGRESSION</span>
                  <div className="experience-meta">
                    <span className="section-label">{item.progression.period}</span>
                    <span className="experience-type">LEADERSHIP</span>
                  </div>
                  <h4 className="glitch-sub" data-text={item.progression.role}>{item.progression.role}</h4>
                  <p>{item.progression.description}</p>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
