'use client';

export function Journey() {
  const journey = [
    {
      year: '2023 - Present',
      title: 'B.Tech Computer Science Engineering',
      organization: 'Pimpri Chinchwad University',
      description: 'CGPA: 7.78 • Focusing on full-stack development and AI applications',
    },
    {
      year: '2024',
      title: 'Web Development Intern',
      organization: 'InAmigos Foundation',
      description:
        'Developed and improved website features, assisted in UI/UX design and responsive web development',
    },
    {
      year: '2024',
      title: 'Red Hat Certified Developer',
      certification: 'Programming in Java EE (AD183)',
      description: 'Advanced Java application development and enterprise technologies',
    },
    {
      year: '2024',
      title: 'Multiple Certifications',
      organization: 'Coursera & Deloitte',
      description:
        'Agile Project Management (Google), Django Web Framework, Full-Stack Development, Deloitte Technology Virtual Experience',
    },
    {
      year: '2021 - 2023',
      title: 'Higher Secondary & Secondary Education',
      organization: 'Class XII: 70% • Class X: 96%',
      description: 'Strong foundational knowledge in computer science and mathematics',
    },
  ];

  return (
    <section
      id="journey"
      className="relative z-10 py-20 md:py-32 px-6 max-w-6xl mx-auto"
    >
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          My Journey
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          A timeline of my education, experience, and achievements in tech.
        </p>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-accent/50 to-accent/20" />

        {/* Timeline items */}
        <div className="space-y-12">
          {journey.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row gap-8 md:gap-12 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Content */}
              <div className="md:w-1/2">
                <div className="p-6 bg-card border border-border/50 rounded-lg hover:border-accent/50 transition-colors">
                  <span className="inline-block px-4 py-1 bg-accent/20 text-accent rounded-full text-xs font-semibold mb-3">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-accent font-semibold text-sm mb-3">
                    {item.organization || item.certification}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Timeline dot */}
              <div className="md:w-1/2 hidden md:flex items-center justify-center">
                <div className="w-4 h-4 bg-accent rounded-full border-4 border-background" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 p-8 bg-card border border-border/50 rounded-xl text-center">
        <h3 className="text-2xl font-bold text-foreground mb-4">
          Want to know more about my story?
        </h3>
        <p className="text-muted-foreground mb-6">
          Let&apos;s connect and discuss how I can contribute to your team.
        </p>
        <a
          href="https://linkedin.com/in/shruti-chitkulwar-a81901292/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full hover:bg-accent/90 transition-colors font-semibold"
        >
          Connect on LinkedIn
        </a>
      </div>
    </section>
  );
}
