const groups = [
  { title: "Programming", text: "Languages and fundamentals", items: ["JavaScript", "Python", "Java", "C"] },
  { title: "Frontend", text: "Interfaces and web experiences", items: ["HTML", "CSS", "React", "Next.js"] },
  { title: "Backend", text: "Application logic and APIs", items: ["Node.js", "Express.js", "Django", "REST APIs"] },
  { title: "Data", text: "Relational data and persistence", items: ["PostgreSQL", "SQL", "MySQL"] },
  { title: "Tools & workflow", text: "Development and collaboration", items: ["Git", "GitHub", "VS Code", "Figma"] }
];
export default function SkillsPage() {
  return <section id="expertise" className="route-page home-section reveal-on-scroll"><header className="page-intro"><span className="section-label">EXPERTISE / TOOLS & THINKING</span><h2 className="section-title"><span className="glitch-line glitch-light" data-text="Tools are useful.">Tools are useful.</span><br/><span className="glitch-line" data-text="Understanding matters more.">Understanding matters more.</span></h2><p>A practical overview of the technologies and areas I work with or am actively developing. This is a working skill set, not a claim of mastery in every tool.</p></header><div className="skills-groups">{groups.map((group, index) => <section className="skill-group" key={group.title}><div><span className="section-label">0{index + 1}</span><h2 className="glitch-sub" data-text={group.title}>{group.title}</h2><p>{group.text}</p></div><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></section>)}</div></section>;
}
