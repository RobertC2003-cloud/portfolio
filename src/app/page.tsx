type Project = {
  number: string;
  name: string;
  description: string;
  category: string;
  artwork: string;
  accent: string;
};

const projects: Project[] = [
  {
    number: "01",
    name: "Fieldnotes",
    description: "A calmer way to collect ideas, notes, and little sparks of inspiration.",
    category: "Product design · Web app",
    artwork: "bg-[#dce7dc]",
    accent: "bg-[#fcfbf6]",
  },
  {
    number: "02",
    name: "Common Ground",
    description: "A community garden platform that helps good things grow locally.",
    category: "Brand · E-commerce",
    artwork: "bg-[#f3d9bd]",
    accent: "bg-[#f8f0e5]",
  },
  {
    number: "03",
    name: "Still / Studio",
    description: "An editorial home for objects made slowly and made to last.",
    category: "Art direction · Website",
    artwork: "bg-[#d9dce8]",
    accent: "bg-[#f4f3ef]",
  },
];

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
            href="#contact"
            className="rounded-full border border-[#20251f]/20 px-4 py-2 transition-colors hover:border-[#20251f] sm:px-5"
          >
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section
        id="about"
        aria-labelledby="hero-heading"
        className="fade-in mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-20 sm:px-10 sm:pb-32 sm:pt-28 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12"
      >
        <div className="max-w-3xl">
          <p className="mb-7 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#70766b]">
            <span className="h-2 w-2 rounded-full bg-[#82904c]" aria-hidden="true" />
            Independent designer &amp; developer
          </p>
          <h1
            id="hero-heading"
            className="text-5xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]"
          >
            Good ideas,
            <br />
            <span className="font-serif italic text-[#82904c]">made tangible.</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 text-[#62685f] sm:text-lg sm:leading-8">
            I&apos;m Robert, a front-end developer who cares about the details. I build
            thoughtful digital experiences that feel as good as they work.
          </p>
        </div>
        <a
          href="#work"
          className="group flex w-fit items-center gap-3 text-sm font-medium"
        >
          Explore selected work
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#20251f]/20 transition-all group-hover:border-[#82904c] group-hover:bg-[#82904c] group-hover:text-white"
          >
            ↓
          </span>
        </a>
      </section>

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
          <span className="pb-1 text-sm text-[#70766b]">2023 — 2025</span>
        </div>

        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.number}
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <div
                className={`group relative flex aspect-[1.45] items-center justify-center overflow-hidden rounded-sm ${project.artwork} ${index === 0 ? "md:aspect-[2.4]" : ""}`}
                aria-hidden="true"
              >
                <div
                  className={`relative flex h-[68%] w-[72%] flex-col overflow-hidden rounded-md p-5 shadow-[0_20px_60px_rgba(32,37,31,0.12)] transition-transform duration-500 group-hover:scale-[1.03] sm:p-8 ${project.accent}`}
                >
                  {index === 0 ? (
                    <>
                      <div className="flex items-center justify-between text-[10px] text-[#687063] sm:text-xs">
                        <span>fieldnotes</span>
                        <span>⌕ &nbsp; +</span>
                      </div>
                      <div className="mt-auto">
                        <p className="font-serif text-2xl italic tracking-tight text-[#3c503e] sm:text-5xl">
                          Make room
                          <br />
                          for wonder.
                        </p>
                        <div className="mt-4 h-px w-full bg-[#3c503e]/20" />
                        <p className="mt-2 text-[8px] text-[#687063] sm:text-xs">
                          A place for everything on your mind.
                        </p>
                      </div>
                    </>
                  ) : index === 1 ? (
                    <>
                      <div className="flex justify-between text-[9px] uppercase tracking-[0.14em] text-[#766750] sm:text-xs">
                        <span>Common Ground</span>
                        <span>Shop / Story</span>
                      </div>
                      <div className="my-auto text-center">
                        <span className="font-serif text-3xl italic text-[#6b7b4e] sm:text-6xl">
                          Grow together
                        </span>
                        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#d5995e] sm:w-24" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between text-[9px] uppercase tracking-[0.14em] text-[#606477] sm:text-xs">
                        <span>Still / Studio</span>
                        <span>Objects for living</span>
                      </div>
                      <div className="my-auto flex items-center justify-center gap-3 sm:gap-6">
                        <span className="h-12 w-12 rounded-full bg-[#b7a99a] sm:h-24 sm:w-24" />
                        <span className="h-16 w-16 rounded-[45%] bg-[#a2a8bc] sm:h-32 sm:w-32" />
                        <span className="h-10 w-10 rounded-full bg-[#d7bd9f] sm:h-20 sm:w-20" />
                      </div>
                    </>
                  )}
                </div>
                <span className="absolute bottom-4 right-5 text-xs font-medium text-[#20251f]/60 sm:bottom-6 sm:right-7">
                  {project.number}
                </span>
              </div>
              <div className="flex flex-col justify-between gap-2 pt-4 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-xl font-medium tracking-tight">{project.name}</h3>
                  <p className="mt-1 max-w-md text-sm leading-6 text-[#62685f]">
                    {project.description}
                  </p>
                </div>
                <p className="shrink-0 pt-1 text-xs text-[#70766b]">{project.category}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer
        id="contact"
        className="border-t border-[#20251f]/15 bg-[#eeefe7]"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#70766b]">
              Have something good in mind?
            </p>
            <p className="mt-2 text-2xl font-medium tracking-tight">
              Let&apos;s make it happen.
            </p>
          </div>
          <div className="flex items-center justify-between gap-8 text-sm text-[#62685f] sm:justify-end">
            <span>© Robert Crosby</span>
            <a href="#top" className="transition-colors hover:text-[#82904c]">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Home;
