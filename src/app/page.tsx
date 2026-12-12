import Image from "next/image";
import About from "../components/About";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import ThemeToggle from "../components/ThemeToggle";
import { profile, projects } from "../data/profile";

const Home = () => {
  return (
    <main
      id="top"
      className="relative isolate min-h-screen text-slate-900 dark:text-slate-100"
    >
      <div className="relative z-10">
        <header className="glass sticky top-0 z-30 border-x-0 border-t-0 border-b border-cyan-700/40 bg-white/80 backdrop-blur-xl dark:border-neon-cyan/50 dark:bg-surface/80">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10 lg:px-12">
            <a
              href="#top"
              className="text-sm font-semibold tracking-tight text-slate-900 transition-colors hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:text-slate-100 dark:hover:text-neon-cyan dark:focus-visible:outline-neon-cyan"
              aria-label="Robert Crosby, home"
            >
              ROBERT CROSBY<span className="text-cyan-700 dark:text-neon-cyan">.</span>
            </a>
            <nav aria-label="Main navigation" className="flex items-center gap-3 font-mono text-xs sm:gap-6 sm:text-sm lg:gap-9">
              <a
                href="#about"
                className="transition-colors hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:hover:text-neon-cyan dark:focus-visible:outline-neon-cyan"
              >
                About
              </a>
              <a
                href="#work"
                className="transition-colors hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:hover:text-neon-cyan dark:focus-visible:outline-neon-cyan"
              >
                Work
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full border border-cyan-700/40 px-3 py-2 transition-colors hover:border-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:border-neon-cyan/40 dark:hover:border-neon-cyan dark:focus-visible:outline-neon-cyan sm:px-5"
              >
                Get in touch <span aria-hidden="true">↗</span>
              </a>
              <ThemeToggle />
            </nav>
          </div>
        </header>

        <Hero />
        <About />

        <section
          id="work"
          aria-labelledby="work-heading"
          className="mx-auto max-w-6xl px-6 pb-28 sm:px-10 sm:pb-36 lg:px-12"
        >
          <div className="mb-8 flex items-end justify-between border-t border-slate-200 pt-5 dark:border-white/10">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-800 before:mr-2 before:content-['//'] dark:text-neon-cyan">
                A few things I&apos;ve made
              </p>
              <h2 id="work-heading" className="text-2xl font-medium tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
                Selected work
              </h2>
            </div>
            <span className="pb-1 font-mono text-xs text-slate-600 dark:text-slate-400">04 projects</span>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="glass group flex flex-col rounded-xl border border-slate-200 p-4 shadow-sm motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-cyan-700 motion-safe:hover:glow-cyan dark:border-white/10 dark:motion-safe:hover:border-neon-cyan"
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} project`}
                  className={`relative mb-5 flex aspect-[1.35] items-center justify-center overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:bg-surface dark:focus-visible:outline-neon-cyan ${project.placeholderColor}`}
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} project preview`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="font-mono text-4xl font-semibold tracking-tight text-cyan-900 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 dark:text-neon-cyan sm:text-5xl"
                    >
                      {project.title}
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg text-cyan-800 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 dark:bg-void/90 dark:text-neon-cyan"
                  >
                    ↗
                  </span>
                </a>
                <div className="flex flex-1 flex-col">
                  <h3 className="text-xl font-medium tracking-tight text-slate-900 dark:text-slate-100">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-fit items-center gap-2 font-mono text-sm font-medium text-cyan-800 underline decoration-cyan-700 decoration-1 underline-offset-4 transition-colors hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:text-neon-cyan dark:decoration-neon-cyan dark:hover:text-cyan-200 dark:focus-visible:outline-neon-cyan"
                    >
                      View project <span aria-hidden="true">↗</span>
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-2 font-mono text-sm font-medium text-cyan-800 underline decoration-cyan-700 decoration-1 underline-offset-4 transition-colors hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:text-neon-cyan dark:decoration-neon-cyan dark:hover:text-cyan-200 dark:focus-visible:outline-neon-cyan"
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <ContactForm />
        <Footer />
      </div>
    </main>
  );
};

export default Home;
