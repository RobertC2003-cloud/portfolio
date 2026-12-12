import { profile } from "../data/profile";

const Hero = () => {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="fade-in mx-auto max-w-6xl px-6 pb-24 pt-20 sm:px-10 sm:pb-32 sm:pt-28 lg:px-12"
    >
      <div className="max-w-3xl">
        <p className="mb-7 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#70766b] dark:text-[#a8ada2]">
          <span className="h-2 w-2 rounded-full bg-[#82904c]" aria-hidden="true" />
          Front-end developer
        </p>
        <h1
          id="hero-heading"
          className="text-5xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]"
        >
          Robert Crosby
        </h1>
        <p className="mt-8 max-w-xl text-base leading-7 text-[#62685f] dark:text-[#b7bdb2] sm:text-lg sm:leading-8">
          Front-end developer building fast, accessible web apps with React and Next.js.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#20251f] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#82904c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82904c] dark:bg-[#dce7dc] dark:text-[#20251f] dark:hover:bg-[#b8c68a]"
        >
          Contact Me
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            ↗
          </span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
