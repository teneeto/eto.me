export type Job = {
  company: string;
  place: string;
  title: string;
  start: string;
  end: string;
  points: string[];
};

export const jobs: Job[] = [
  {
    company: "SeamlessHR",
    place: "Nigeria",
    title: "Senior React Native / Mobile App Developer",
    start: "Nov 2025",
    end: "Present",
    points: [
      "I build and maintain React Native apps for enterprise HR and workforce management, and show the team how to run end-to-end tests with AI tools and CI.",
    ],
  },
  {
    company: "Clooza",
    place: "Nigeria",
    title: "Co-founder and Software Engineer",
    start: "Feb 2025",
    end: "Oct 2025",
    points: [
      "I led frontend development on web and mobile in React, React Native and TypeScript, and worked on the Go services and CI/CD pipelines.",
    ],
  },
  {
    company: "Callstack",
    place: "Wrocław, Poland (remote)",
    title: "Senior React Native Engineer",
    start: "Apr 2022",
    end: "Jan 2025",
    points: [
      "I shipped accounting and tax features for Expensify, and worked on FATMAP, a 3D mapping app for the outdoors, with Realm and Mapbox.",
      "I gave workshops on React, data persistence and performance, including sessions for Amazon, General Motors and AutoZone.",
    ],
  },
  {
    company: "Bene Studio",
    place: "Budapest, Hungary",
    title: "Software Engineer (Full Stack / React Native)",
    start: "Jun 2020",
    end: "Jun 2022",
    points: [
      "I built React, React Native and Angular apps for AGCO’s precision farming products, led the architecture of its MultiBrand proof of concept and refactored the FendtOne app.",
      "I also migrated the Visoft game engine from JavaScript to Kotlin.",
    ],
  },
  {
    company: "Retailar Technologies",
    place: "Lagos, Nigeria",
    title: "Lead Frontend Engineer",
    start: "Mar 2019",
    end: "May 2020",
    points: [
      "I led development of retail and merchant web apps in React, wrote automated tests and set down how the frontend team works.",
    ],
  },
  {
    company: "KuBitX",
    place: "Mahé, Seychelles",
    title: "Frontend Developer",
    start: "Feb 2018",
    end: "Feb 2019",
    points: ["I built and maintained the frontend of a cryptocurrency exchange wallet in React."],
  },
];

export const skills: { label: string; items: string }[] = [
  { label: "Mobile", items: "React Native, Expo, Kotlin, Swift" },
  { label: "Web", items: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Storybook" },
  { label: "State and data", items: "Redux, Zustand, React Query, Realm, REST, GraphQL" },
  { label: "Testing", items: "Jest, React Native Testing Library, AI-assisted end-to-end testing" },
  { label: "Build and delivery", items: "Metro, Re.Pack, GitHub Actions, Azure DevOps" },
];
