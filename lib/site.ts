// All copy and settings for the site live here, so wording can change
// without touching components. Lines marked TODO need a real value
// from Quarkfly before launch.

export const site = {
  name: "Quarkfly Tech Solutions",
  shortName: "Quarkfly",
  tagline: "Driving Digital Excellence, Leading the Change.",
  description:
    "Quarkfly is a software house that builds custom web, mobile and desktop software, ERP systems, data platforms and AI automation for growing businesses.",
  // TODO: replace with the real address and number before launch.
  email: "hello@quarkfly.com",
  whatsapp: "",
  location: "Indonesia",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/quarkfly/" },
  { label: "Instagram", href: "https://www.instagram.com/quarkfly/" },
];

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export const capabilities = [
  "Web applications",
  "Mobile apps",
  "Desktop software",
  "ERP systems",
  "System integration",
  "Data pipelines",
  "AI automation",
  "IoT dashboards",
];

export type Service = {
  id: string;
  title: string;
  body: string;
  points: string[];
};

export const services: Service[] = [
  {
    id: "software",
    title: "Custom software",
    body: "Web apps, mobile apps and desktop software designed around the way your business actually works, built from scratch and owned by you.",
    points: ["Web", "iOS & Android", "Windows & macOS", "Internal tools"],
  },
  {
    id: "erp",
    title: "ERP & business systems",
    body: "Sales, inventory, finance and HR in one connected system, so data is entered once and trusted everywhere.",
    points: ["Modules", "Reporting", "Migration"],
  },
  {
    id: "data",
    title: "Data engineering",
    body: "Pipelines that pull scattered data into one clean source, ready for dashboards and decisions.",
    points: ["ETL", "Warehousing", "Dashboards"],
  },
  {
    id: "ai",
    title: "AI & automation",
    body: "Take repetitive work off your team: document reading, smart routing and assistants trained on your own data.",
    points: ["Workflows", "Document AI", "Assistants"],
  },
  {
    id: "infra",
    title: "Infrastructure & integration",
    body: "Cloud setup, networks and the glue between the systems you already run.",
    points: ["Cloud", "Networking", "APIs"],
  },
  {
    id: "iot",
    title: "IoT solutions",
    body: "Connect sensors and machines to software you can monitor and act on, from the factory floor to the warehouse.",
    points: ["Sensors", "Monitoring", "Alerts"],
  },
];

export const steps = [
  {
    title: "Discover",
    body: "We listen first. You walk us through the problem, the people involved and what success looks like.",
    output: "Written scope and estimate",
  },
  {
    title: "Design",
    body: "Flows and screens are designed and tested with you before a line of production code is written.",
    output: "Clickable prototype",
  },
  {
    title: "Build",
    body: "Development happens in short cycles. Every cycle ends with something you can open and try.",
    output: "Working build every sprint",
  },
  {
    title: "Test",
    body: "Your team uses it with real data. We fix, tune and harden until it is ready for daily work.",
    output: "Tested release",
  },
  {
    title: "Launch & support",
    body: "We ship it, train your people and stay on for improvements as your business changes.",
    output: "Support plan",
  },
];

export const values = [
  {
    title: "Fast, and done properly",
    body: "Quick progress you can see, without cutting the corners that cost you later.",
  },
  {
    title: "Built for the people who use it",
    body: "Designed for the staff who open it every morning, not just for the demo.",
  },
  {
    title: "Built with you",
    body: "You see the work and make the calls at every stage. No black box.",
  },
];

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

export const vision =
  "To drive digital transformation with innovative technology that meets our clients' needs, focused on quality, performance and user experience, building leading applications in step with global technology.";

export const mission = [
  {
    title: "Performance and quality",
    body: "Deliver applications focused on performance, quality, interface and user experience, so they are efficient and make a positive impact.",
  },
  {
    title: "Built for the long run",
    body: "Build reliable, scalable and sustainable software that keeps pace with global technology.",
  },
  {
    title: "Close collaboration",
    body: "Listen closely, tailor every solution and involve clients at each stage, so results are relevant and on time.",
  },
  {
    title: "Responsive to change",
    body: "Adapt quickly when things change, keeping solutions effective in a dynamic environment.",
  },
  {
    title: "Continuous innovation",
    body: "Bring in current technology, including AI and automation, to make solutions smarter and more efficient.",
  },
  {
    title: "Uncompromising standards",
    body: "Strict development standards, thorough testing and regular updates on every project.",
  },
  {
    title: "User-centred design",
    body: "Make every application easy to use, intuitive and pleasant from the first day.",
  },
  {
    title: "Long-term partnership",
    body: "Build lasting relationships through transparency, trust and shared success that speeds up our clients' growth.",
  },
];

// Shown only when filled in. Add real clients and testimonials once
// they have agreed to be named.
export const clients: { name: string; logo?: string }[] = [];
export const testimonials: { quote: string; name: string; role: string }[] = [];

// TODO: confirm these answers match how Quarkfly works.
export const faqs = [
  {
    q: "How much does a project cost?",
    a: "It depends on scope. After a free consultation we send a written estimate broken down by feature, so you know what you are paying for before anything starts.",
  },
  {
    q: "How long does it take?",
    a: "Smaller tools can be live in a few weeks; larger systems are delivered in stages, so your team starts using parts of it early.",
  },
  {
    q: "Can you work with the systems we already have?",
    a: "Yes. We regularly connect new software to existing databases, spreadsheets, ERPs and third-party services instead of replacing everything.",
  },
  {
    q: "Who owns the code?",
    a: "You do. The source code and documentation are handed over at the end of the project.",
  },
  {
    q: "What happens after launch?",
    a: "We train your team and offer ongoing support and improvement plans, so the software keeps up as your business grows.",
  },
];

export const needs = [
  "Web app",
  "Mobile app",
  "Desktop software",
  "ERP / business system",
  "Data or AI",
  "Not sure yet",
];
