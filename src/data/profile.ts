export const profile = {
  email: "your-email@example.com",
  bio: "I'm a front-end developer in training who enjoys turning ideas into clean, responsive interfaces. I recently built a book summary app, an NFT marketplace, and a movie search site, and I'm looking for an internship where I can keep learning on a real team.",
  photoPath: "",
  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Redux Toolkit",
    "Firebase",
    "Stripe",
    "REST APIs",
    "HTML & CSS",
    "Git & GitHub",
  ],
};

export type Project = {
  title: string;
  description: string;
  image?: string;
  link: string;
  github?: string;
  placeholderColor: string;
};

export const projects: Project[] = [
  {
    title: "Summarist",
    description:
      "A book summary app with Firebase login, debounced search, an audio player, and Stripe subscriptions.",
    link: "https://summarist-thx8.vercel.app",
    placeholderColor: "bg-[#dce7dc]",
  },
  {
    title: "Ultraverse NFT Marketplace",
    description:
      "A React marketplace with carousels, a countdown timer, filtering, and author profiles.",
    link: "https://robert-internship.vercel.app",
    placeholderColor: "bg-[#e2ddef]",
  },
  {
    title: "Simplified Flix",
    description: "A movie search site using the OMDb API.",
    link: "https://final-movie-project-chi.vercel.app",
    placeholderColor: "bg-[#f3d9d3]",
  },
  {
    title: "YouTube Clone",
    description:
      "Video browsing app built with React and Vite that searches and plays videos using the YouTube Data API.",
    link: "https://youtube-clone-s6g1.vercel.app",
    github: "https://github.com/RobertC2003-cloud/youtube-clone",
    placeholderColor: "bg-[#f0d0d0]",
  },
];
