export type Project = {
  name: string;
  image: string;
  imageAlt: string;
  summary: string;
  role: string;
  stack: string[];
  links: { label: string; href: string }[];
};

export const expensify: Project = {
  name: "Expensify",
  image: "expensify",
  imageAlt: "Expensify home page with the headline Travel and expense, at the speed of chat",
  summary:
    "Expensify’s app runs on iOS, Android and the web from one React Native codebase. I built its accounting page, QuickBooks Online settings and tax tracking that keeps working offline.",
  role: "Senior React Native Engineer, through Callstack",
  stack: ["React Native", "React Native Web", "TypeScript", "Onyx"],
  links: [
    {
      label: "My pull requests",
      href: "https://github.com/Expensify/App/pulls?q=is%3Apr+author%3Ateneeto+is%3Amerged",
    },
    { label: "Web app", href: "https://new.expensify.com/" },
    { label: "App Store", href: "https://apps.apple.com/us/app/expensify-travel-expense/id471713959" },
    { label: "Google Play", href: "https://play.google.com/store/apps/details?id=org.me.mobiexpensifyg" },
  ],
};

export const projects: Project[] = [
  {
    name: "React Navigation",
    image: "react-navigation",
    imageAlt: "React Navigation home page",
    summary:
      "The routing and navigation library for React Native. I added an animation option to bottom tabs, so apps can animate the move from one tab to the next.",
    role: "Open-source contributor",
    stack: ["React Native", "TypeScript"],
    links: [
      { label: "Pull request", href: "https://github.com/react-navigation/react-navigation/pull/11323" },
      { label: "Website", href: "https://reactnavigation.org/" },
    ],
  },
  {
    name: "React Native Paper",
    image: "react-native-paper",
    imageAlt: "React Native Paper home page with two phones showing its components",
    summary:
      "Callstack’s Material Design component library. I added hover states for apps that run on the web, and typed the cursor colour option for text inputs.",
    role: "Open-source contributor",
    stack: ["React Native", "React Native Web", "TypeScript"],
    links: [
      { label: "Hover support", href: "https://github.com/callstack/react-native-paper/pull/3909" },
      { label: "Cursor colour", href: "https://github.com/callstack/react-native-paper/pull/3896" },
      { label: "Website", href: "https://reactnativepaper.com/" },
    ],
  },
  {
    name: "Our Haven",
    image: "ourhaven",
    imageAlt: "Our Haven home page with the headline Welcome to the safest place from chores",
    summary:
      "An app for ordering food, laundry and home cleaning. I led the frontend and moved the mobile app from Expo to the React Native CLI for better performance and more control over native features.",
    role: "Frontend lead",
    stack: ["React Native", "React", "Firebase", "GraphQL"],
    links: [
      { label: "Website", href: "https://ourhaven.app/" },
      { label: "App Store", href: "https://apps.apple.com/us/app/our-haven/id1629873945" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=app.ourhaven.ourhaven" },
    ],
  },
  {
    name: "Clooza",
    image: "clooza",
    imageAlt: "Clooza landing page with the headline Closer to what matters to you",
    summary:
      "A discovery platform that connects people to events, activities and places. As co-founder I led frontend development on web and mobile from February to October 2025.",
    role: "Co-founder and software engineer",
    stack: ["React", "Next.js", "React Native", "Tailwind CSS", "Go"],
    links: [{ label: "Website", href: "https://clooza.com/" }],
  },
  {
    name: "Tensfer",
    image: "tensfer",
    imageAlt: "Tensfer home page with the headline Connect to all your centralized exchanges",
    summary:
      "A wallet that connected centralised exchanges with decentralised finance. I built its Chrome extension, where people managed assets, moved funds and paid from the browser.",
    role: "Frontend lead",
    stack: ["React", "Next.js", "Chrome extension"],
    links: [],
  },
];

export const earlierProjects: Project[] = [
  {
    name: "Retailar",
    image: "retailar",
    imageAlt: "Retailar home page with the headline Source products directly from manufacturers",
    summary: "Retail and merchant web apps that let shops buy stock directly from manufacturers.",
    role: "Lead frontend engineer",
    stack: ["React", "GSAP", "Three.js"],
    links: [],
  },
  {
    name: "KuBitX",
    image: "kubitx",
    imageAlt: "KuBitX home page with the headline Send money across Africa in seconds",
    summary: "The frontend of a cryptocurrency exchange wallet for sending money across Africa.",
    role: "Frontend developer",
    stack: ["React"],
    links: [],
  },
];
