import FadeUp from "./FadeUp";

export default function ProcessTimeline() {
  const steps = [
    {
      step: "01",
      title: "Understand Your Business",
      desc: "We discuss your goals, challenges, and expectations in detail."
    },
    {
      step: "02",
      title: "Design & Development",
      desc: "I design and build a solution tailored to your business needs."
    },
    {
      step: "03",
      title: "Review & Refinement",
      desc: "You review the work, and refinements are made based on feedback."
    },
    {
      step: "04",
      title: "Launch & Support",
      desc: "Project goes live with ongoing support and maintenance."
    }
  ];

  return (
    <section className="section timeline-section">
      <FadeUp>
        <h2>How I Work</h2>
      </FadeUp>

      <div className="timeline">
        {steps.map((item, index) => (
          <FadeUp delay={index * 0.1} key={item.step}>
            <div className="timeline-item">
              <div className="timeline-dot">{item.step}</div>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
