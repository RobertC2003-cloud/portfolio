import Image from "next/image";
import About from "../components/About";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import { profile, projects } from "../data/profile";

const Home = () => {
  return (
    <main id="top" className="min-h-screen bg-[#f7f7f2] text-[#20251f]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10 lg:px-12">
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight transition-opacity hover:opacity-60"
          aria-label="Robert Crosby, home"
        >
          ROBERT CROSBY<span className="text-[#82904c]">.</span>
        </a>
        <nav aria-label="Main navigation" className="flex items-center gap-6 text-sm sm:gap-9">
          <a href="#about" className="transition-colors hover:text-[#82904c]">
            About
          </a>
          <a href="#work" className="transition-colors hover:text-[#82904c]">
            Work
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-[#20251f]/20 px-4 py-2 transition-colors hover:border-[#20251f] sm:px-5"
          >
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <Hero />
      <About />

      <section
        id="work"
        aria-labelledby="work-heading"
        className="mx-auto max-w-6xl px-6 pb-28 sm:px-10 sm:pb-36 lg:px-12"
      >
        <div className="mb-8 flex items-end justify-between border-t border-[#20251f]/15 pt-5">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#70766b]">
              A few things I&apos;ve made
            </p>
            <h2 id="work-heading" className="text-2xl font-medium tracking-tight sm:text-3xl">
              Selected work
            </h2>
          </div>
          <span className="pb-1 text-sm text-[#70766b]">03 projects</span>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col rounded-md bg-white/70 p-4 shadow-sm motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-lg"
            >
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} project`}
                className={`relative mb-5 flex aspect-[1.35] items-center justify-center overflow-hidden rounded-sm ${project.placeholderColor}`}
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
                    className="font-serif text-5xl italic tracking-tight text-[#20251f]/60 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 sm:text-6xl"
                  >
                    {project.title}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#f7f7f2] text-lg motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                >
                  ↗
                </span>
              </a>
              <div className="flex flex-1 flex-col">
                <h3 className="text-xl font-medium tracking-tight">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#62685f]">
                  {project.description}
                </p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-medium underline decoration-[#82904c] decoration-1 underline-offset-4 transition-colors hover:text-[#82904c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82904c]"
                >
                  View project <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Home;
