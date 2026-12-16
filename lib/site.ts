// Settings that are the same in every language. All wording lives in
// lib/i18n (en.ts is the source; id.ts and zh.ts are translations).
// Lines marked TODO need a real value from Quarkfly before launch.

export const site = {
  name: "Quarkfly Tech Solutions",
  shortName: "Quarkfly",
  tagline: "Driving Digital Excellence, Leading the Change.",
  // TODO: replace with the real address and number before launch.
  email: "hello@quarkfly.com",
  whatsapp: "",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/quarkfly/" },
  { label: "Instagram", href: "https://www.instagram.com/quarkfly/" },
];

// Section anchors, in menu order. Labels come from the language file.
export const sections = ["services", "process", "about", "faq"] as const;

// TODO: confirm this list matches the tools the team actually uses.
export const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Vue",
  "Flutter",
  "Kotlin",
  "Swift",
  "Node.js",
  "Laravel",
  "Go",
  "Python",
  "PostgreSQL",
  "MySQL",
  "Docker",
  "Google Cloud",
  "Firebase",
];

// Shown only when filled in. Add real clients and testimonials once
// they have agreed to be named.
export const clients: { name: string; logo?: string }[] = [];
export const testimonials: { quote: string; name: string; role: string }[] = [];
