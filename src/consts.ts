export const SITE = {
  TITLE: "Damian",
  DESCRIPTION: "Damian’s technical knowledge base, security research archive, and systems projects.",
  GITHUB: "https://github.com/damian100",
  EMAIL: "lsu011127@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 4,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const CATEGORIES = [
  "Reverse Engineering",
  "Malware Analysis",
  "Windows Internals",
  "Virtualization",
  "Binary Analysis",
  "Infrastructure",
  "Computer Architecture",
] as const;

export type Category = typeof CATEGORIES[number];
