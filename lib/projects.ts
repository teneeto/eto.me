export type Product = {
  name: string;
  image: string;
  imageAlt: string;
  role: string;
  summary: string;
  href: string;
};

export const products: Product[] = [
  {
    name: "Clooza",
    image: "clooza",
    imageAlt: "Clooza home page with the headline Turn what you create into a business without borders",
    role: "Co-founder and software engineer, 2025",
    summary:
      "A platform where creators sell tickets, products and creative work. I led frontend development on web and mobile in React, React Native and TypeScript.",
    href: "https://clooza.com/",
  },
  {
    name: "Bybull",
    image: "bybull",
    imageAlt: "Bybull trading screen with a price chart and an order book",
    role: "Frontend lead, when it was called Tensfer",
    summary:
      "An app for trading stocks, gold and crypto. In its Tensfer days I built the Chrome extension, where people managed assets, moved funds and paid from the browser.",
    href: "https://bybull.ai/",
  },
  {
    name: "Our Haven",
    image: "ourhaven",
    imageAlt: "Our Haven home page with the headline Welcome to the safest place from chores",
    role: "Frontend lead",
    summary:
      "An app for ordering food, laundry and home cleaning. I moved the mobile app from Expo to the React Native CLI for better performance and more control over native features.",
    href: "https://ourhaven.app/",
  },
];

export type Contribution = { project: string; summary: string; merged: string; href: string };

/** Merged work in other people's libraries. Expensify has its own section. */
export const contributions: Contribution[] = [
  {
    project: "React Navigation",
    summary:
      "Added animation to bottom tabs. Tab animations went on to be one of the highlights of React Navigation 7.",
    merged: "Aug 2023",
    href: "https://github.com/react-navigation/react-navigation/pull/11323",
  },
  {
    project: "React Native Paper",
    summary: "Added hover states, so its components respond to a mouse on the web.",
    merged: "Oct 2023",
    href: "https://github.com/callstack/react-native-paper/pull/3909",
  },
  {
    project: "React Native Paper",
    summary: "Added support for the cursor colour option in text inputs.",
    merged: "Jun 2023",
    href: "https://github.com/callstack/react-native-paper/pull/3896",
  },
];
