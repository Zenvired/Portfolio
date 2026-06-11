import { useEffect, useRef, useState } from 'react';
import { contacts, content } from '@/mocks/portfolio';
import { useTheme } from '@/components/ThemeProvider';

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { isDark } = useTheme();
  const section = content.sections.contact;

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
    <section id="contact" ref={sectionRef} className="relative py-20 md:py-28 px-6 md:px-10 lg:px-16">
      <div className="w-full max-w-7xl mx-auto">
        <span className="eyebrow">{section.eyebrow}</span>

        <h2 className="section-title">
          {section.title} <span className="gradient-text">{section.highlight}</span>
        </h2>

        <p className="section-lead mb-12 md:mb-16">
          {section.lead}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {contacts.map((contact, i) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={`card-space animate-hover-lift flex items-center gap-4 transition-all duration-700 group ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-accent-orange/10 text-accent-orange text-xl flex-shrink-0 group-hover:bg-accent-orange/20 transition-colors">
                <i className={contact.icon} />
              </div>
              <div className="min-w-0">
                <div className={`text-sm font-medium ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{contact.label}</div>
                <div className={`text-sm font-medium truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>{contact.value}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
