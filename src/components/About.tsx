import Image from "next/image";
import { profile } from "../data/profile";

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="glass mx-auto grid max-w-6xl gap-12 rounded-2xl border-slate-200 px-6 pb-24 pt-20 dark:border-white/10 sm:px-10 sm:pb-32 sm:pt-28 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-12"
    >
      <div className="flex justify-center lg:justify-start">
        <div className="relative flex aspect-square w-56 items-center justify-center overflow-hidden rounded-full bg-cyan-50 ring-8 ring-slate-200/70 dark:bg-neon-cyan/10 dark:ring-neon-cyan/20 sm:w-72">
          {profile.photoPath ? (
            <Image
              src={profile.photoPath}
              alt="Robert Crosby"
              fill
              sizes="(min-width: 640px) 18rem, 14rem"
              className="object-cover"
            />
          ) : (
            <span
              role="img"
              aria-label="Robert Crosby initials"
              className="font-mono text-6xl font-semibold tracking-tight text-cyan-800 dark:text-neon-cyan sm:text-7xl"
            >
              RC
            </span>
          )}
        </div>
      </div>

      <div className="mx-auto w-full max-w-2xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-cyan-800 before:mr-2 before:content-['//'] dark:text-neon-cyan">
          A little about me
        </p>
        <h2
          id="about-heading"
          className="text-3xl font-medium tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl"
        >
          Learning by building.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
          {profile.bio}
        </p>

        <h3 className="mb-4 mt-8 font-mono text-sm font-medium uppercase text-cyan-800 dark:text-neon-cyan">
          Skills &amp; tools
        </h3>
        <ul className="flex flex-wrap gap-2" aria-label="Skills">
          {profile.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-cyan-700/50 bg-white/70 px-3 py-1.5 font-mono text-xs text-cyan-900 dark:border-neon-cyan/40 dark:bg-void/60 dark:text-cyan-100"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
