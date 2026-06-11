import { useEffect, useRef, useState } from 'react';
import { certificates, content } from '@/mocks/portfolio';
import { useTheme } from '@/components/ThemeProvider';

export default function CertificatesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { isDark } = useTheme();
  const section = content.sections.certificates;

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
    <section id="certificates" ref={sectionRef} className="relative py-20 md:py-28 px-6 md:px-10 lg:px-16">
      <div className="w-full max-w-7xl mx-auto">
        <span className="eyebrow">{section.eyebrow}</span>

        <h2 className="section-title">
          {section.title} <span className="gradient-text">{section.highlight}</span>
        </h2>

        <p className="section-lead mb-12 md:mb-16">
          {section.lead}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, i) => (
            <div
              key={cert.title}
              className={`card-space animate-hover-lift transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-accent-orange/10 text-accent-orange text-xl flex-shrink-0">
                  <i className={cert.icon} />
                </div>
                <div>
                  <h3 className={`text-lg font-semibold font-display ${isDark ? 'text-white' : 'text-gray-900'}`}>{cert.title}</h3>
                  <div className="text-xs text-accent-orange mt-1 font-medium">{cert.meta}</div>
                </div>
              </div>

              <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{cert.description}</p>

              <a
                href={cert.link}
                className="inline-flex items-center gap-2 text-sm text-accent-orange hover:text-accent-amber transition-colors font-medium"
              >
                Verify Credentials
                <i className="ri-arrow-right-line" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
