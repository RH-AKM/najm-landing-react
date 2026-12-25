export default function CTA({ title, text, email }) {
  return (
    <section className="cta-section section-pad" id="contact">
      <div className="container">
        <div className="cta-panel">
          <span className="cta-kicker">PRÊT À PASSER À L'ACTION ?</span>
          <h2>{title}</h2>
          <p>{text}</p>
          <a className="button button-dark" 
             href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
             target="_blank"
             rel="noopener noreferrer"
>
  Rejoindre la formation
</a>
          <span className="cta-orb cta-orb-one" aria-hidden="true" />
          <span className="cta-orb cta-orb-two" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}