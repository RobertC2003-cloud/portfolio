import { profile } from "../data/profile";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/RobertC2003-cloud",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/your-linkedin-profile/",
  },
  {
    label: "Twitter",
    href: "https://twitter.com/your-twitter-handle",
  },
];

const Footer = () => {
  return (
    <footer
      className="border-t border-slate-200 bg-white/70 dark:border-white/10 dark:bg-transparent"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-800 before:mr-2 before:content-['//'] dark:text-neon-cyan">
            Have something good in mind?
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 inline-block text-2xl font-medium tracking-tight text-slate-900 transition-colors hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:text-slate-100 dark:hover:text-neon-cyan dark:focus-visible:outline-neon-cyan"
          >
            Let&apos;s make it happen.
          </a>
          <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">© Robert Crosby</p>
        </div>
        <div className="flex flex-col gap-5 text-sm text-slate-600 dark:text-slate-400 sm:items-end">
          <nav aria-label="Social links" className="flex gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} (opens in a new tab)`}
                className="transition-colors hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:hover:text-neon-cyan dark:focus-visible:outline-neon-cyan"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#top"
            className="w-fit transition-colors hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:hover:text-neon-cyan dark:focus-visible:outline-neon-cyan"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
