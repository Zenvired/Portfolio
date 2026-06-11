import { useTheme } from '@/components/ThemeProvider';
import { content } from '@/mocks/portfolio';

export default function Footer() {
  const { isDark } = useTheme();

  return (
    <footer className={`relative py-8 px-6 md:px-10 lg:px-16 border-t ${isDark ? 'border-space-500/20' : 'border-gray-200/50'}`}>
      <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
          &copy; {new Date().getFullYear()} {content.profile.name}
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Zenvire"
            target="_blank"
            rel="noopener noreferrer"
            className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all ${isDark ? 'bg-space-500/20 text-gray-400 hover:text-accent-orange hover:bg-space-500/40' : 'bg-gray-100/50 text-gray-500 hover:text-accent-orange hover:bg-gray-200/50'}`}
            aria-label="GitHub"
          >
            <i className="ri-github-fill" />
          </a>
          <a
            href="mailto:abdullahishaq0264@gmail.com"
            className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all ${isDark ? 'bg-space-500/20 text-gray-400 hover:text-accent-orange hover:bg-space-500/40' : 'bg-gray-100/50 text-gray-500 hover:text-accent-orange hover:bg-gray-200/50'}`}
            aria-label="Email"
          >
            <i className="ri-mail-line" />
          </a>
        </div>
      </div>
    </footer>
  );
}
