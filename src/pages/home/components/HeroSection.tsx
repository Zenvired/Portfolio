import { useEffect, useRef, useState } from 'react';
import { content, getAge, focusTags } from '@/mocks/portfolio';
import { useCountUp } from '@/hooks/useAnimations';
import { useTheme } from '@/components/ThemeProvider';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [age, setAge] = useState(getAge());
  const ageCount = useCountUp(age, 2000, 500);
  const codingCount = useCountUp(content.profile.stats.codingYears, 2000, 700);
  const { isDark } = useTheme();
  const nameParts = content.profile.name.split(' ');
  const firstName = nameParts[0] || content.profile.shortName;
  const remainingName = nameParts.slice(1).join(' ');
  const heroDescription = `${age} year old ${content.profile.heroDescription}`;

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

  useEffect(() => {
    const interval = setInterval(() => {
      setAge(getAge());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="portfolio-hero"
    >
      <div className="portfolio-hero__grid">
        <div className="portfolio-hero__copy">
          <div
            className={`mb-8 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <span className="portfolio-hero__eyebrow">
              <i className="ri-circle-fill text-xs mr-2 align-middle" />
              AVAILABLE FOR COLLABORATION
            </span>
          </div>

          <h1
            className={`portfolio-hero__title transition-all duration-1000 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            } ${isDark ? 'text-white' : 'text-gray-900'}`}
          >
            Hi, I&apos;m{' '}
            <span className="portfolio-hero__name">{firstName}</span>
            <br />
            <span className="portfolio-hero__name">{remainingName}</span>
          </h1>

          <p
            className={`portfolio-hero__lead transition-all duration-1000 delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            } ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            {heroDescription}
          </p>

          <div
            className={`portfolio-hero__actions transition-all duration-1000 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <a href="#projects" className="portfolio-hero__button portfolio-hero__button--primary group">
              <i className="ri-shield-lock-line group-hover:animate-bounce" />
              Inspect Projects
            </a>
            <a
              href="https://github.com/Zenvire"
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-hero__button portfolio-hero__button--ghost"
            >
              <i className="ri-github-line" />
              GitHub Profile
            </a>
            <a href="#contact" className="portfolio-hero__button portfolio-hero__button--ghost">
              <i className="ri-mail-line" />
              Say Hello
            </a>
          </div>

          <div className="portfolio-hero__stats">
            <div
              className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '400ms' }}
            >
              <div className={`portfolio-hero__stat-number ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {ageCount}
              </div>
              <div className={`portfolio-hero__stat-label ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                Years of Age
              </div>
            </div>
            <div
              className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '500ms' }}
            >
              <div className={`portfolio-hero__stat-number ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {content.profile.stats.techStacks}
              </div>
              <div className={`portfolio-hero__stat-label ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                Tech Stacks
              </div>
            </div>
            <div
              className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '600ms' }}
            >
              <div className={`portfolio-hero__stat-number ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {codingCount}+
              </div>
              <div className={`portfolio-hero__stat-label ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                Years Coding
              </div>
            </div>
          </div>
        </div>

        <div
          className={`portfolio-hero__card-wrap transition-all duration-1000 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div
            className={`portfolio-hero__card ${
              isDark
                ? 'portfolio-hero__card--dark'
                : 'portfolio-hero__card--light'
            }`}
          >
            <div className="portfolio-hero__status">
              <span className="portfolio-hero__status-dot" />
              <span className={isDark ? 'text-green-400' : 'text-green-600'}>
                Available for collaboration
              </span>
            </div>

            <div className="portfolio-hero__avatar-shell">
              <div className="portfolio-hero__avatar">
                <span>AI</span>
              </div>
            </div>

            <div className="portfolio-hero__tags">
              {focusTags.map((tag, idx) => (
                <div
                  key={tag}
                  className={`portfolio-hero__tag ${idx === focusTags.length - 1 ? 'portfolio-hero__tag--last' : ''} ${
                    isDark
                      ? 'portfolio-hero__tag--dark'
                      : 'portfolio-hero__tag--light'
                  }`}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
