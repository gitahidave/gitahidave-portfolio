import { FaLinkedin, FaTwitter, FaGithub, FaGitlab } from 'react-icons/fa6';

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/davidgitahi',
    icon: FaLinkedin,
  },
  {
    name: 'Twitter',
    href: 'https://x.com/daveydavekenya',
    icon: FaTwitter,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/gitahidave',
    icon: FaGithub,
  },
  {
    name: 'GitLab',
    href: 'https://gitlab.com/gitahidave',
    icon: FaGitlab,
  },
];

export default function Footer() {
  return (
    <footer className="py-20 border-t border-white/10 bg-[#0c0c0c] relative z-10">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start gap-2">
            <a
              href="#"
              className="font-bebas text-2xl tracking-[0.2em] text-accent hover:text-accent-dark transition-colors"
            >
              DAVID.G
            </a>
            <p className="text-[10px] uppercase tracking-[0.15em] text-gray-600">
              &copy; {new Date().getFullYear()} David Gitahi — All Rights Reserved.
            </p>
          </div>

          <div className="flex items-center justify-center gap-4">
            {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="w-12 h-12 flex items-center justify-center rounded-full border border-white/5 bg-[#141414] text-gray-500 hover:border-accent-dark hover:text-accent hover:-translate-y-1 transition-all duration-300"
              >
                <Icon className="text-lg" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/3 text-center">
          <p className="font-serif-display italic text-gray-700 text-sm opacity-40">
            Building the future of the web, one commit at a time.
          </p>
        </div>
      </div>
    </footer>
  );
}