import { useState } from "react";

const email = "adithyajnair369@gmail.com";

export default function ContactPage() {
  const [status, setStatus] = useState("");
  const submitForm = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: email,
      su: form.get("subject"),
      body: `From: ${form.get("name")} (${form.get("email")})\n\n${form.get("message")}`,
    });
    window.open(`https://mail.google.com/mail/?${params.toString()}`, "_blank", "noopener,noreferrer");
    setStatus("A Gmail draft was opened. If it didn’t open, email me directly at adithyajnair369@gmail.com.");
  };

  return <div className="route-page contact-page">
    <section className="contact-panel">
      <div className="contact-intro"><span className="section-label">GET IN TOUCH</span><h2><span className="glitch-line glitch-light" data-text="Let's start">Let's start</span><br/><span className="glitch-line" data-text="with a conversation.">with a conversation.</span></h2><p>I'm currently open to relevant opportunities and thoughtful collaborations. Send a note and I’ll get back to you.</p><div className="contact-links"><a href={`mailto:${email}`}><span>Email</span><strong>{email}</strong><b>↗</b></a><a href="https://github.com/thepirate2004" target="_blank" rel="noreferrer"><span>GitHub</span><strong>github.com/thepirate2004</strong><b>↗</b></a><a href="https://www.linkedin.com/in/adithya-j-nair/" target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>Connect professionally</strong><b>↗</b></a></div></div>
      <form className="contact-form" onSubmit={submitForm}>
        <label htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" required maxLength="100"/>
        <label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength="160"/>
        <label htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" required maxLength="140"/>
        <label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="6" required maxLength="4000"/>
        <button className="button button-primary" type="submit">Open Gmail draft <span>↗</span></button>
        <p className="form-status" aria-live="polite">{status}</p>
      </form>
    </section>
  </div>;
}
