import ScrollReveal from "./scroll/ScrollReveal";

const principles = [
  { number: "01", title: "Fundamentals", text: "Build a clear understanding of core programming concepts." },
  { number: "02", title: "Practical learning", text: "Use structured notes and exercises to practise independently." },
  { number: "03", title: "Community", text: "Learn alongside others with community support." }
];

export default function LearningSection() {
  return <ScrollReveal as="section" id="learning" className="learning-section reveal-on-scroll" direction="up">
    <div className="learning-heading">
      <span className="section-label">COMMUNITY INITIATIVE · 100% FREE</span>
      <h2><span className="glitch-line glitch-light" data-text="Beyond building products,">Beyond building products,</span><br/><span className="glitch-line" data-text="building knowledge.">building knowledge.</span></h2>
      <p className="learning-name glitch-sub" data-text="HEXVAULT Learning">HEXVAULT <span>Learning</span></p>
    </div>
    <div className="learning-body">
      <p>HEXVAULT Learning is a 100% free, self-paced programming learning initiative focused on making practical software education more accessible.</p>
      <p>Through structured learning notes, practical exercises, and community support, it encourages learners to understand programming fundamentals, practise independently, and use AI as a learning tool rather than a shortcut.</p>
    </div>
    <div className="learning-principles">{principles.map((principle) => <article key={principle.number}><span>{principle.number}</span><h3 className="glitch-sub" data-text={principle.title}>{principle.title}</h3><p>{principle.text}</p></article>)}</div>
      <div className="learning-footer"><p className="learning-philosophy">FUNDAMENTALS FIRST <i>·</i> AI SECOND <i>·</i> INNOVATION NEXT</p><a className="button button-primary" href="https://chat.whatsapp.com/HvfGiJ4QPsbB0jhkhL7Qou" target="_blank" rel="noopener noreferrer">Explore HEXVAULT Learning <span>↗</span></a></div>
  </ScrollReveal>;
}
