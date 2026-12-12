import Image from "next/image";
import { profile } from "../data/profile";

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto grid max-w-6xl gap-12 border-t border-[#20251f]/15 px-6 pb-24 pt-20 dark:border-white/15 sm:px-10 sm:pb-32 sm:pt-28 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-12"
    >
      <div className="flex justify-center lg:justify-start">
        <div className="relative flex aspect-square w-56 items-center justify-center overflow-hidden rounded-full bg-[#dce7dc] ring-8 ring-[#dce7dc]/40 dark:bg-[#344237] dark:ring-[#344237]/40 sm:w-72">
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
              className="font-serif text-6xl italic tracking-tight text-[#3c503e] dark:text-[#c5d0b1] sm:text-7xl"
            >
              RC
            </span>
          )}
        </div>
      </div>

      <div className="mx-auto w-full max-w-2xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#70766b] dark:text-[#a8ada2]">
          A little about me
        </p>
        <h2
          id="about-heading"
          className="text-3xl font-medium tracking-tight sm:text-4xl"
        >
          Learning by building.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-[#62685f] dark:text-[#b7bdb2] sm:text-lg sm:leading-8">
          {profile.bio}
        </p>

        <h3 className="mb-4 mt-8 text-sm font-medium">Skills &amp; tools</h3>
        <ul className="flex flex-wrap gap-2" aria-label="Skills">
          {profile.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-[#20251f]/15 px-3 py-1.5 text-sm text-[#62685f] dark:border-white/20 dark:text-[#b7bdb2]"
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
