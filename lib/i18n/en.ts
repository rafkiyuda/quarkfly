// English copy. This is the default language and the source for the other
// translations: id.ts and zh.ts must keep the same shape.

export type Service = {
  id: "software" | "erp" | "data" | "ai" | "infra" | "iot";
  title: string;
  body: string;
  points: string[];
};

export const en = {
  langName: "English",
  description:
    "Quarkfly is a software house that builds custom web, mobile and desktop software, ERP systems, data platforms and AI automation for growing businesses.",
  nav: {
    services: "Services",
    process: "Process",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    start: "Start a project",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    language: "Language",
  },
  hero: {
    title: "Software built for the way your business works.",
    body: "Custom web, mobile and desktop software, ERP systems, data platforms and AI automation. One focused team, from the first conversation to launch day and beyond.",
    primary: "Start a project",
    secondary: "Explore services",
    note: "Free consultation, written estimate before any work starts.",
    marquee: "What we build",
    capabilities: [
      "Web applications",
      "Mobile apps",
      "Desktop software",
      "ERP systems",
      "System integration",
      "Data pipelines",
      "AI automation",
      "IoT dashboards",
    ],
  },
  story: {
    label: "Why the name",
    title: "A quark is the smallest building block of matter. To fly is to go as far as you want.",
    body: "That is how we build software. Small, well-made pieces that hold together as your business grows, with room to take it further than you planned.",
  },
  services: {
    label: "Services",
    title: "One partner for the software your business needs.",
    intro:
      "Most of our work is custom software. Around it, we build the systems, data and automation that make it pay off.",
    items: [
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
    ] as Service[],
  },
  process: {
    eyebrow: "How a project runs",
    title: "You see the work at every step.",
    intro: "Five stages, and each one ends with something you can open, try and sign off before we move on.",
    youGet: "You get",
    keepScrolling: "Keep scrolling to follow the project",
    cta: "Book a free consultation",
    steps: [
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
    ],
  },
  why: {
    label: "Why Quarkfly",
    title: "A small team that works like part of yours.",
    intro: "What changes when the people building your software are the people you talk to.",
    us: "With Quarkfly",
    them: "Typical outsourcing",
    // TODO: confirm each row matches how Quarkfly works before launch.
    rows: [
      { topic: "Who you talk to", us: "The people designing and building your software", them: "An account manager who passes messages on" },
      { topic: "How you see progress", us: "A working build you can open every sprint", them: "Status reports and a demo near the end" },
      { topic: "What you pay for", us: "A written estimate broken down by feature", them: "A single figure that grows with change requests" },
      { topic: "Who owns the code", us: "You do, with documentation handed over", them: "Often unclear, or locked to the vendor" },
      { topic: "After launch", us: "Training, support and steady improvements", them: "A handover, then you are on your own" },
    ],
    values: [
      { title: "Fast, and done properly", body: "Quick progress you can see, without cutting the corners that cost you later." },
      { title: "Built for the people who use it", body: "Designed for the staff who open it every morning, not just for the demo." },
      { title: "Built with you", body: "You see the work and make the calls at every stage. No black box." },
    ],
  },
  about: {
    label: "About us",
    title: "Where we are headed.",
    blurb: "Quarkfly Tech Solutions is a software house based in Indonesia, building software for businesses of every size and industry.",
    visionLabel: "Our vision",
    vision:
      "To drive digital transformation with innovative technology that meets our clients' needs, focused on quality, performance and user experience, building leading applications in step with global technology.",
    missionLabel: "Our mission",
    missionTitle: "Eight commitments behind every project.",
    prev: "Previous",
    next: "Next",
    mission: [
      { title: "Performance and quality", body: "Deliver applications focused on performance, quality, interface and user experience, so they are efficient and make a positive impact." },
      { title: "Built for the long run", body: "Build reliable, scalable and sustainable software that keeps pace with global technology." },
      { title: "Close collaboration", body: "Listen closely, tailor every solution and involve clients at each stage, so results are relevant and on time." },
      { title: "Responsive to change", body: "Adapt quickly when things change, keeping solutions effective in a dynamic environment." },
      { title: "Continuous innovation", body: "Bring in current technology, including AI and automation, to make solutions smarter and more efficient." },
      { title: "Uncompromising standards", body: "Strict development standards, thorough testing and regular updates on every project." },
      { title: "User-centred design", body: "Make every application easy to use, intuitive and pleasant from the first day." },
      { title: "Long-term partnership", body: "Build lasting relationships through transparency, trust and shared success that speeds up our clients' growth." },
    ],
  },
  tech: {
    trustedBy: "Trusted by",
    label: "Technology",
    title: "Proven tools, picked for your project.",
    intro: "We choose the stack that suits your product and the team who will look after it, not the trend of the month.",
  },
  faq: {
    label: "FAQ",
    title: "Questions we hear often.",
    asideTitle: "Something else on your mind?",
    asideBody: "Ask us directly. The first conversation is free.",
    asideCta: "Ask a question",
    // TODO: confirm these answers match how Quarkfly works.
    items: [
      { q: "How much does a project cost?", a: "It depends on scope. After a free consultation we send a written estimate broken down by feature, so you know what you are paying for before anything starts." },
      { q: "How long does it take?", a: "Smaller tools can be live in a few weeks; larger systems are delivered in stages, so your team starts using parts of it early." },
      { q: "Can you work with the systems we already have?", a: "Yes. We regularly connect new software to existing databases, spreadsheets, ERPs and third-party services instead of replacing everything." },
      { q: "Who owns the code?", a: "You do. The source code and documentation are handed over at the end of the project." },
      { q: "What happens after launch?", a: "We train your team and offer ongoing support and improvement plans, so the software keeps up as your business grows." },
    ],
  },
  contact: {
    label: "Contact",
    title: "Tell us what you want to build.",
    steps: [
      { title: "Send us a short note", body: "A few lines about the problem is enough to start." },
      { title: "Free consultation", body: "We talk it through with you and ask the questions that shape the scope." },
      { title: "Written estimate", body: "You get the scope and cost in writing before any work begins." },
    ],
    email: "Email",
    whatsapp: "WhatsApp",
    name: "Your name",
    company: "Company",
    emailField: "Email",
    need: "What do you need?",
    needs: ["Web app", "Mobile app", "Desktop software", "ERP / business system", "Data or AI", "Not sure yet"],
    message: "Tell us about the project",
    placeholder: "What problem should the software solve?",
    submit: "Send enquiry",
    idle: "We read every message ourselves.",
    opened: "Your email app should open with the message. If it does not, write to {email}.",
  },
  // Sample text inside the small app screens (Services cards and Process).
  mock: {
    software: {
      app: "Operations",
      menu: ["Overview", "Orders", "Inventory", "Customers", "Reports"],
      week: "This week",
      range: "Last 7 days",
      kpis: [["Revenue", "48.2M", "+12%"], ["Orders", "326", "+8%"], ["Low stock", "9 items", ""]],
      hello: "Good morning, Sinta",
      attendance: "Attendance",
      checkedIn: "Checked in",
      rows: [["Overtime", "3 h"], ["Leave left", "7 days"], ["Payslip", "View"]],
    },
    erp: {
      title: "Sales order SO-0412",
      delivery: "Delivery to Bandung branch",
      lines: [["Rice 5 kg", "120", "Rp 8.4M"], ["Cooking oil 2 L", "80", "Rp 2.9M"], ["Sugar 1 kg", "60", "Rp 1.1M"]],
      inStock: "In stock",
      low: "Low",
      stages: ["Confirmed", "Picked", "Invoiced", "Shipped"],
      toast: "Invoice sent to Finance, stock updated",
    },
    data: {
      title: "Sales by channel",
      range: "Last 6 weeks",
      total: "Rp 1.28B",
      channels: ["Store", "Online", "Marketplace"],
      tip: "Wk {n}: Rp {v}M",
      synced: "Synced from POS, spreadsheets and CRM",
    },
    ai: {
      title: "Read from invoice",
      fields: [["Supplier", "CV Maju Bersama"], ["Invoice no.", "INV/2026/0381"], ["Due date", "30 Dec 2026"], ["Total", "Rp 14,750,000"]],
    },
    infra: {
      log: ["$ deploy production", "✓ build finished in 42s", "✓ 128 tests passed", "✓ database backed up", "→ rolling out to 3 servers", "✓ live, no downtime"],
      uptime: "Uptime, 30 days",
    },
    iot: {
      site: "Warehouse, Cikarang",
      cold: "Cold room A",
      line: "Line 2",
      rate: "1,240/h",
      gate: "Gate 3",
      open: "Open",
      closed: "Closed",
      humidity: "Humidity",
      forklift: "Forklift 4",
      bay: "Bay 7",
      warnTitle: "Cold room A above 5°C",
      warnBody: "Alert sent to the shift lead",
      okTitle: "All sensors normal",
      okBody: "48 devices reporting",
      stats: [["Today's output", "9,860 units"], ["Energy use", "412 kWh"], ["Doors opened", "37 times"]],
    },
    scope: {
      file: "scope-and-estimate.pdf",
      title: "Scope, phase 1",
      priorities: ["Must have", "Should have", "Later"],
      rows: [["Order and stock dashboard", "0", "3 wk"], ["Sales app for field staff", "0", "4 wk"], ["Invoices from orders", "1", "2 wk"], ["Monthly reports by email", "2", "1 wk"]],
    },
    note: { label: "Your note", text: "Can the order button sit higher on the screen?" },
    board: {
      title: "sprint 3 board",
      cols: [
        { name: "To do", items: ["Export to Excel", "Staff roles"] },
        { name: "In progress", items: ["Stock alerts", "Order search"] },
        { name: "Done", items: ["Login", "Product list", "Order form"] },
      ],
    },
    tests: {
      title: "test run, release 1.0",
      items: ["Orders save with the right stock count", "Invoices match the order totals", "Works on the warehouse tablets", "Staff can only see their own branch", "Handles 500 orders a day"],
    },
    launch: {
      release: "Release",
      live: "Live for every branch",
      trained: "Team trained",
      staff: "24 staff",
      request: "Request from your team",
      requestText: "Add a weekly stock report",
      planned: "Planned for next update",
    },
  },
  footer: {
    services: "Services",
    company: "Company",
    touch: "Get in touch",
    location: "Indonesia",
    bottom: "Custom software, ERP, data and AI",
  },
};

export type Content = typeof en;
