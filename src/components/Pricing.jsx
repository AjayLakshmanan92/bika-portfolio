import FadeUp from "./FadeUp";

export default function Pricing() {
  return (
    <section className="section pricing">
      <FadeUp>
        <h2>Simple, Transparent Pricing</h2>
        <p className="pricing-sub">
          No hidden costs. Pay for what your business needs.
        </p>
      </FadeUp>

      <div className="pricing-grid">
        <FadeUp delay={0.1}>
          <div className="price-card">
            <h3>Starter Website</h3>
            <p className="price">₹20,000+</p>
            <ul>
              <li>Business Website</li>
              <li>Mobile Responsive</li>
              <li>WhatsApp Integration</li>
            </ul>
          </div>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div className="price-card featured">
            <h3>Custom Business Software</h3>
            <p className="price">₹75,000+</p>
            <ul>
              <li>Custom Software</li>
              <li>Admin Dashboard</li>
              <li>Reports & Automation</li>
            </ul>
          </div>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="price-card">
            <h3>Ongoing Support & Maintenance</h3>
            <p className="price">₹2,000 / month</p>
            <ul>
              <li>Maintenance</li>
              <li>Security Updates</li>
              <li>Priority Support</li>
            </ul>
          </div>
        </FadeUp>
         <p className="price">Not sure which plan fits? I'll help you choose — free consultation.</p>
      </div>
    </section>
  );
}
