import { useEffect, useRef, useState } from 'react';
import { content, projects } from '@/mocks/portfolio';
import { useTheme } from '@/components/ThemeProvider';

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { isDark } = useTheme();
  const section = content.sections.projects;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="relative py-20 md:py-28 px-6 md:px-10 lg:px-16">
      <div className="w-full max-w-7xl mx-auto">
        <span className="eyebrow">{section.eyebrow}</span>

        <h2 className="section-title">
          {section.title} <span className="gradient-text">{section.highlight}</span>
        </h2>

        <p className="section-lead mb-12 md:mb-16">
          {section.lead}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`card-space animate-hover-lift transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-accent-orange/10 text-accent-orange text-xl mb-5">
                <i className={project.icon} />
              </div>

              <h3 className={`text-lg font-semibold mb-2 font-display ${isDark ? 'text-white' : 'text-gray-900'}`}>{project.title}</h3>
              <div className="text-xs text-accent-orange mb-4 font-medium">{project.meta}</div>

              <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 text-xs border rounded-full ${isDark ? 'text-gray-400 border-space-500/50 bg-space-500/20' : 'text-gray-600 border-gray-300/50 bg-gray-100/50'}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-accent-orange hover:text-accent-amber transition-colors font-medium"
              >
                Explore Code
                <i className="ri-arrow-right-line" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
