'use client';

import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple form submission handler
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const contactLinks = [
    {
      label: 'Email',
      value: 'shrutichitkulwar@gmail.com',
      href: 'mailto:shrutichitkulwar@gmail.com',
      icon: '📧',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/shruti-chitkulwar-a81901292',
      href: 'https://linkedin.com/in/shruti-chitkulwar-a81901292/',
      icon: '💼',
    },
    {
      label: 'GitHub',
      value: 'github.com/shrutichitkulwar-spec',
      href: 'https://github.com/shrutichitkulwar-spec',
      icon: '💻',
    },
    {
      label: 'Location',
      value: 'Pune, India',
      href: '#',
      icon: '📍',
    },
  ];

  return (
    <section
      id="contact"
      className="relative z-10 py-20 md:py-32 px-6 max-w-6xl mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left side - Contact info */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Let&apos;s Connect
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            I&apos;m always excited to discuss new projects, ideas, and opportunities.
            Feel free to reach out!
          </p>

          <div className="space-y-4">
            {contactLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-card border border-border/50 rounded-lg hover:border-accent/50 transition-colors group"
              >
                <span className="text-2xl">{link.icon}</span>
                <div>
                  <p className="text-sm text-muted-foreground">{link.label}</p>
                  <p className="text-foreground font-semibold group-hover:text-accent transition-colors">
                    {link.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Social links */}
          <div className="mt-10 flex gap-4">
            {[
              {
                name: 'GitHub',
                url: 'https://github.com/shrutichitkulwar-spec',
                icon: 'GH',
              },
              {
                name: 'LinkedIn',
                url: 'https://linkedin.com/in/shruti-chitkulwar-a81901292/',
                icon: 'LI',
              },
              {
                name: 'Email',
                url: 'mailto:shrutichitkulwar@gmail.com',
                icon: 'EM',
              },
            ].map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-accent/20 border border-accent/30 rounded-full text-accent font-bold hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Right side - Contact form */}
        <div className="p-8 bg-card border border-border/50 rounded-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-foreground mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border/50 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent/50 transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-foreground mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border/50 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent/50 transition-colors"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-foreground mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-background border border-border/50 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent/50 transition-colors resize-none"
                placeholder="Your message..."
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors font-semibold"
            >
              {submitted ? '✓ Message Sent!' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 pt-8 border-t border-border/50 text-center">
        <p className="text-muted-foreground">
          © 2024 Shruti Chitkulwar. All rights reserved.
        </p>
        <p className="text-muted-foreground text-sm mt-2">
          Crafted with React, Next.js, and Tailwind CSS
        </p>
      </div>
    </section>
  );
}
