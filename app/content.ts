export type Project = {
  name: string;
  tag: string;
  subtitle: string;
  text: string;
  detail: string;
  repo?: string;
};

export const github = "https://github.com/sheinminnoo";

export const linkedin =
  "https://www.linkedin.com/in/sheinminoo/";

export const links = [
  "About Me",
  "Experience",
  "Projects",
  "Contact",
];

export const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "C#",
  "ASP.NET Core",
  "JavaScript",
  "Tailwind CSS",
];

export const stories: Project[] = [
  {
    name: "Mealmino",
    tag: "React / TypeScript / Tailwind CSS",
    subtitle: "What can I cook with what I have?",
    text:
      "I started Mealmino around a familiar student problem. I’d open the fridge, see a few ingredients and still have no idea what to make.",
    detail:
      "The recipe matcher compares pantry items with each recipe’s ingredients. I kept that logic separate from the React components so I can test how a missing ingredient affects a match without rendering the whole page. The web app is still in development.",
  },
  {
    name: "Manga Hub",
    tag: "React / Express / MongoDB",
    repo: "manga-hub",
    subtitle: "A reading platform with room for discussion",
    text:
      "For my BSc final-year project, I built a place where readers can discover manga, read chapters and keep their favourites together.",
    detail:
      "Readers can discuss what they’ve read. The same platform also provides tools for managing the catalogue, with a React frontend and a Node.js API.",
  },
  {
    name: "AuthFlow",
    tag: "TypeScript / Node.js / MongoDB",
    repo: "authflow.tempest",
    subtitle: "From account registration to sign-in",
    text:
      "I built a REST API that handles registration, email verification and sign-in. A one-time password confirms access to the email address.",
    detail:
      "The API validates credentials and uses JSON Web Tokens for authentication. I separated request validation from the account logic so each step is easier to follow.",
  },
  {
    name: "The Kurt Times",
    tag: "Next.js / TypeScript / Tailwind CSS / Framer Motion",
    subtitle: "A portfolio you can read like a paper",
    text:
      "I wanted readers to skim my work, stop on an interesting headline and open the story without losing their place.",
    detail:
      "I used Next.js to generate a static front page. The masthead, typography and column rules give each section a place on the page. Pointer movement adds depth to the illustration, while readers who prefer less motion get a still edition.",
  },
];