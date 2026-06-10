'use client';

import Link from 'next/link';

export function Projects() {
  const projects = [
    {
      title: 'AI Resume Screener',
      description:
        'Analyzes resumes against job descriptions using OpenAI API. Scores match percentage, identifies keyword gaps, and suggests improvements—reducing manual screening effort significantly.',
      tech: ['Python', 'Flask', 'React', 'OpenAI API'],
      role: 'Full Stack Developer',
      year: '2024',
    },
    {
      title: 'E-Learning Platform (MERN)',
      description:
        'Comprehensive online learning platform with course creation, user management, and real-time instructor-student communication. Implemented JWT authentication and role-based access control.',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      role: 'Full Stack Developer',
      year: '2024',
    },
    {
      title: 'IoT Smart Air Quality Monitor',
      description:
        'IoT system using Arduino Uno with air quality sensors and cloud connectivity. Measures, analyzes, and visualizes real-time environmental data—deployed in campus lab.',
      tech: ['Arduino', 'Python', 'Cloud API', 'Sensors'],
      role: 'IoT Developer',
      year: '2023',
    },
  ];

  return (
    <section
      id="projects"
      className="relative z-10 py-20 md:py-32 px-6 max-w-6xl mx-auto"
    >
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Featured Projects
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Showcasing my best work across full-stack development, AI integration, and IoT
          systems.
        </p>
      </div>

      <div className="grid md:grid-cols-1 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group p-8 bg-card border border-border/50 rounded-xl hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
              <div>
                <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2">{project.year}</p>
              </div>
              <div className="text-right">
                <span className="inline-block px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-semibold">
                  {project.role}
                </span>
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-accent/10 border border-accent/30 rounded-full text-xs text-accent font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-muted-foreground mb-6">
          Interested in collaborating or learning more about my work?
        </p>
        <button
          onClick={() => {
            const element = document.getElementById('contact');
            element?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="px-8 py-3 bg-accent text-accent-foreground rounded-full hover:bg-accent/90 transition-colors font-semibold"
        >
          Get in Touch
        </button>
      </div>
    </section>
  );
}
