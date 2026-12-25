export type StoryChapter = {
  id: string;
  year: string;
  title: string;
  company: string;
  role: string;
  text: string;
  sky: [string, string];
  links: { label: string; href: string }[];
};

export const story: StoryChapter[] = [
  {
    id: "seychelles",
    year: "2018",
    title: "It starts on an island",
    company: "KuBitX, Mahé, Seychelles",
    role: "Frontend Developer",
    text: "My story opens with a crypto wallet. I built and looked after the frontend of KuBitX’s exchange wallet in React, so people could send money across Africa.",
    sky: ["#b9ece2", "#0c2740"],
    links: [],
  },
  {
    id: "lagos",
    year: "2019",
    title: "Then a busy market",
    company: "Retailar Technologies, Lagos, Nigeria",
    role: "Lead Frontend Engineer",
    text: "At Retailar I led the frontend team. We built web shops where retailers buy stock straight from manufacturers, with React, GSAP and Three.js.",
    sky: ["#ffd25e", "#2a1745"],
    links: [],
  },
  {
    id: "budapest",
    year: "2020",
    title: "Tractors, of all things",
    company: "Bene Studio, Budapest, Hungary",
    role: "Software Engineer",
    text: "I built apps for AGCO, whose tools help farmers run precision machines. I led the architecture of one proof of concept and refactored the FendtOne app.",
    sky: ["#f9bccb", "#1d1c4a"],
    links: [],
  },
  {
    id: "wroclaw",
    year: "2022",
    title: "A town with 29 windows",
    company: "Callstack, Wrocław, Poland (remote)",
    role: "Senior React Native Engineer",
    text: "Each window is a pull request I merged into Expensify’s open-source app: the accounting page, QuickBooks settings, tax tracking that works offline. Pick one to read the code.",
    sky: ["#cfe6ff", "#141b3c"],
    links: [
      {
        label: "All 29 on GitHub",
        href: "https://github.com/Expensify/App/pulls?q=is%3Apr+author%3Ateneeto+is%3Amerged",
      },
    ],
  },
  {
    id: "clooza",
    year: "2025",
    title: "I start something of my own",
    company: "Clooza, Nigeria",
    role: "Co-founder and Software Engineer",
    text: "I co-founded Clooza, a place to find events, activities and things to do. I led the frontend on web and mobile, and wrote some of the Go behind it.",
    sky: ["#ffb199", "#30133f"],
    links: [{ label: "Visit Clooza", href: "https://clooza.com/" }],
  },
  {
    id: "today",
    year: "Now",
    title: "Apps for the working day",
    company: "SeamlessHR, Nigeria",
    role: "Senior React Native / Mobile App Developer",
    text: "Today I build the React Native apps that companies use to manage their people. I also show the team how AI tools can test an app from end to end.",
    sky: ["#ffe3a3", "#152a45"],
    links: [],
  },
];
