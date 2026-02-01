import Logo from "./Logo";
export default function Hero() {
  return (
    <section className="hero">
       <div className="hero-logo">
        <Logo width={140} />
      </div>
         {/* Hero Content */}
      <h1>Websites & software that work for your business</h1>

      <p className="hero-sub">
        Helping small businesses automate work, attract customers,
        and grow faster.
      </p>

      <a href="#contact" className="btn">Get Free Demo</a>
      <div className="trust">
  <span>8+ Years Experience</span>
  <span>Business-Focused</span>
  <span>Long-term Support</span>
</div>
    </section>
  );
}
