import { useEffect, useRef, useState } from 'react';
import { content, skills } from '@/mocks/portfolio';
import { useTheme } from '@/components/ThemeProvider';

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { isDark } = useTheme();
  const section = content.sections.skills;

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
    <section id="skills" ref={sectionRef} className="relative py-20 md:py-28 px-6 md:px-10 lg:px-16">
      <div className="w-full max-w-7xl mx-auto">
        <span className="eyebrow">{section.eyebrow}</span>

        <h2 className="section-title">
          {section.title} <span className="gradient-text">{section.highlight}</span>
        </h2>

        <p className="section-lead mb-12 md:mb-16">
          {section.lead}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <div
              key={skill.title}
              className={`card-space animate-hover-lift transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-accent-orange/10 text-accent-orange text-xl mb-5">
                <i className={skill.icon} />
              </div>

              <h3 className={`text-lg font-semibold mb-2 font-display ${isDark ? 'text-white' : 'text-gray-900'}`}>{skill.title}</h3>
              <div className="text-xs text-accent-orange mb-4 font-medium">{skill.meta}</div>

              <ul className="space-y-2">
                {skill.items.map((item) => (
                  <li key={item} className={`text-sm flex items-start gap-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    <span className="text-accent-orange mt-1.5">
                      <span className="block w-1 h-1 rounded-full bg-current" />
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
