'use client';

export function About() {
  return (
    <section
      id="about"
      className="relative z-10 py-20 md:py-32 px-6 max-w-6xl mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left side - Text content */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Me
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I&apos;m a 4th-year Computer Science student at Pimpri Chinchwad University
              with a passion for building full-stack applications and exploring AI/ML
              technologies.
            </p>
            <p>
              My journey in tech started with a curiosity about how things work on the
              web, which evolved into hands-on experience with MERN stack, Django, and
              cloud technologies like AWS.
            </p>
            <p>
              I thrive in collaborative environments where I can combine technical skills
              with creative problem-solving. My strengths include quick adaptability,
              effective communication, and the ability to manage multiple projects
              simultaneously.
            </p>
            <p>
              Beyond coding, I&apos;m passionate about creative pursuits like painting and exploring
              artistic expression. I&apos;m also an avid learner currently studying Japanese language,
              which fuels my curiosity for exploring different cultures and perspectives.
            </p>
          </div>

          {/* Key stats */}
          <div className="grid grid-cols-2 gap-6 mt-10">
            <div className="p-4 bg-card rounded-lg border border-border/50">
              <div className="text-3xl font-bold text-accent">3+</div>
              <div className="text-sm text-muted-foreground">Projects Built</div>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border/50">
              <div className="text-3xl font-bold text-accent">5+</div>
              <div className="text-sm text-muted-foreground">Certifications</div>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border/50">
              <div className="text-3xl font-bold text-accent">10+</div>
              <div className="text-sm text-muted-foreground">Tech Skills</div>
            </div>
          </div>
        </div>

        {/* Right side - Skills */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-8">Technical Skills</h3>

          {/* Languages */}
          <div className="mb-8">
            <h4 className="text-accent font-semibold mb-3">Languages</h4>
            <div className="flex flex-wrap gap-2">
              {['Python', 'Java', 'JavaScript', 'C', 'SQL', 'HTML', 'CSS'].map(
                (skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-card border border-accent/30 rounded-full text-sm text-foreground hover:border-accent/60 transition-colors"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Frameworks */}
          <div className="mb-8">
            <h4 className="text-accent font-semibold mb-3">Frameworks</h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'Node.js', 'Django', 'Flask', 'Spring Boot', 'Express.js'].map(
                (skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-card border border-accent/30 rounded-full text-sm text-foreground hover:border-accent/60 transition-colors"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="mb-8">
            <h4 className="text-accent font-semibold mb-3">Tools & Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {[
                'MongoDB',
                'MySQL',
                'Git',
                'AWS',
                'Docker',
                'RESTful APIs',
                'Arduino',
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-card border border-accent/30 rounded-full text-sm text-foreground hover:border-accent/60 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Interests & Hobbies */}
          <div>
            <h4 className="text-accent font-semibold mb-3">Interests & Passions</h4>
            <div className="space-y-3">
              <div className="p-4 bg-card border border-border/50 rounded-lg">
                <div className="text-sm font-semibold text-foreground mb-1">Creative Arts</div>
                <p className="text-xs text-muted-foreground">
                  Passionate about painting and artistic expression. I believe creativity enhances problem-solving in tech.
                </p>
              </div>
              <div className="p-4 bg-card border border-border/50 rounded-lg">
                <div className="text-sm font-semibold text-foreground mb-1">Japanese Language</div>
                <p className="text-xs text-muted-foreground">
                  Currently learning Japanese to explore new perspectives and cultural understanding.
                </p>
              </div>
              <div className="p-4 bg-card border border-border/50 rounded-lg">
                <div className="text-sm font-semibold text-foreground mb-1">Innovation</div>
                <p className="text-xs text-muted-foreground">
                  Driven by the curiosity to build innovative solutions that make a real impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
