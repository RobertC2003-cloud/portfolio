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
      className="border-t border-[#20251f]/15 bg-[#eeefe7] dark:border-white/15 dark:bg-[#1e241e]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-12">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#70766b] dark:text-[#a8ada2]">
            Have something good in mind?
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 inline-block text-2xl font-medium tracking-tight transition-colors hover:text-[#82904c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82904c] dark:hover:text-[#b8c68a]"
          >
            Let&apos;s make it happen.
          </a>
          <p className="mt-6 text-sm text-[#62685f] dark:text-[#b7bdb2]">© Robert Crosby</p>
        </div>
        <div className="flex flex-col gap-5 text-sm text-[#62685f] dark:text-[#b7bdb2] sm:items-end">
          <nav aria-label="Social links" className="flex gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} (opens in a new tab)`}
                className="transition-colors hover:text-[#82904c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82904c] dark:hover:text-[#b8c68a]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#top"
            className="w-fit transition-colors hover:text-[#82904c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82904c] dark:hover:text-[#b8c68a]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
