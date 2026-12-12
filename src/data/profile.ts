export const profile = {
  email: "your-email@example.com",
};

export type Project = {
  title: string;
  description: string;
  image?: string;
  link: string;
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
];
