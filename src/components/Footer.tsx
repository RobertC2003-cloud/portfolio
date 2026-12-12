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
    <footer id="contact" className="border-t border-[#20251f]/15 bg-[#eeefe7]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-12">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#70766b]">
            Have something good in mind?
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 inline-block text-2xl font-medium tracking-tight transition-colors hover:text-[#82904c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82904c]"
          >
            Let&apos;s make it happen.
          </a>
          <p className="mt-6 text-sm text-[#62685f]">© Robert Crosby</p>
        </div>
        <div className="flex flex-col gap-5 text-sm text-[#62685f] sm:items-end">
          <nav aria-label="Social links" className="flex gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} (opens in a new tab)`}
                className="transition-colors hover:text-[#82904c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82904c]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#top"
            className="w-fit transition-colors hover:text-[#82904c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82904c]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
