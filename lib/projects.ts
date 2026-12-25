export type Entry = { name: string; summary: string; when: string; href: string };

/** Merged work in other people's repositories. */
export const openSource: Entry[] = [
  {
    name: "Expensify",
    summary:
      "29 merged pull requests, including the accounting page, QuickBooks Online settings and tax tracking that works offline.",
    when: "2023 to 2024",
    href: "https://github.com/Expensify/App/pulls?q=is%3Apr+author%3Ateneeto+is%3Amerged",
  },
  {
    name: "React Navigation",
    summary: "Added animation to bottom tabs, which went on to be a highlight of React Navigation 7.",
    when: "2023",
    href: "https://github.com/react-navigation/react-navigation/pull/11323",
  },
  {
    name: "React Native Paper",
    summary: "Added hover states for the web and a cursor colour option for text inputs.",
    when: "2023",
    href: "https://github.com/callstack/react-native-paper/pulls?q=is%3Apr+author%3Ateneeto+is%3Amerged",
  },
];

export const products: (Entry & { image: string })[] = [
  {
    name: "Clooza",
    image: "clooza",
    summary:
      "A platform where creators sell tickets, products and creative work. I co-founded it and led the frontend.",
    when: "2025",
    href: "https://clooza.com/",
  },
  {
    name: "Bybull",
    image: "bybull",
    summary:
      "An app for trading stocks, gold and crypto. I led the frontend and built its Chrome extension when it was Tensfer.",
    when: "",
    href: "https://bybull.ai/",
  },
  {
    name: "Our Haven",
    image: "ourhaven",
    summary:
      "An app for ordering food, laundry and home cleaning. I led the frontend and moved it to the React Native CLI.",
    when: "",
    href: "https://ourhaven.app/",
  },
];
