import FadeUp from "./FadeUp";
export default function Services() {
  return (
    <section className="section">
      <FadeUp>
  <h2>Services</h2>
</FadeUp>
      <div className="cards">
        <FadeUp delay={0.1}><div className="card">
          <h3>Business Websites</h3>
          <p>Fast, responsive websites that convert visitors into customers.</p>
        </div></FadeUp>
        <FadeUp delay={0.1}><div className="card">
          <h3>Website Maintenance</h3>
          <p>Monthly updates, backups, security & ongoing support.</p>
        </div></FadeUp> 
        <FadeUp delay={0.1}><div className="card">
          <h3>Business Automation</h3>
          <p>Billing, CRM & admin dashboards to reduce manual work.</p>
        </div></FadeUp>
      </div>
    </section>
  );
}
