import FadeUp from "./FadeUp";

export default function Projects() {
  const projects = [
    {
      title: "Billing & Invoice System",
      tag: "Business Automation",
      description:
        "A simple billing system for small businesses to generate invoices, track payments, and view reports.",
      features: [
        "Invoice generation",
        "Customer management",
        "Monthly sales reports"
      ],
      demoUrl: "https://bika-billing.vercel.app/"
    },
    {
      title: "Admin Dashboard",
      tag: "Internal Tool",
      description:
        "Role-based admin dashboard to manage users, data, and business operations efficiently.",
      features: [
        "Secure login",
        "Role-based access",
        "Dashboard analytics"
      ]
    },
    {
      title: "Business Website",
      tag: "Website Development",
      description:
        "Responsive business website with WhatsApp integration to improve customer inquiries.",
      features: [
        "Mobile responsive",
        "Fast loading",
        "WhatsApp contact"
      ]
    }
  ];

  return (
    <section className="section projects-section">
      <FadeUp>
        <h2>Sample Projects</h2>
        <p className="projects-sub">
          Examples of solutions I build for real business needs.
        </p>
      </FadeUp>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <FadeUp delay={index * 0.1} key={project.title}>
           <div className={`project-card ${project.demoUrl ? "featured" : ""}`}>
              <span className="project-tag">{project.tag}</span>
             {project.demoUrl && (
    <span className="featured-label">⭐ Featured Project</span>
  )}
              <h3>
                {project.title}
                {project.demoUrl && (
                  <span className="live-badge">LIVE DEMO</span>
                )}
              </h3>

              <p>{project.description}</p>

              <ul>
                {project.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>

              {project.demoUrl && (
                <div className="project-actions">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    View Live Demo
                  </a>
                </div>
              )}
            </div>
          </FadeUp>
        ))}

        <a href="#contact" className="project-link">
          Request Demo →
        </a>
      </div>
    </section>
  );
}
