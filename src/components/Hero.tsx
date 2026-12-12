import { profile } from "../data/profile";

const Hero = () => {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="fade-in mx-auto max-w-6xl px-6 pb-24 pt-20 sm:px-10 sm:pb-32 sm:pt-28 lg:px-12"
    >
      <div className="max-w-3xl">
        <p className="mb-7 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-800 before:mr-1 before:content-['//'] dark:text-neon-cyan">
          <span className="h-2 w-2 rounded-full bg-cyan-700 dark:bg-neon-cyan" aria-hidden="true" />
          Front-end developer
        </p>
        <h1
          id="hero-heading"
          className="text-gradient text-5xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]"
        >
          Robert Crosby
        </h1>
        <p className="mt-8 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
          Front-end developer building fast, accessible web apps with React and Next.js.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="group pulse-glow mt-8 inline-flex items-center gap-3 rounded-full bg-neon-cyan px-6 py-3 text-sm font-semibold text-void transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:focus-visible:outline-neon-cyan"
        >
          Contact Me
          <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5">
            ↗
          </span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
