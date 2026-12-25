export type PullRequestKind = "accounting" | "modernising" | "interface";

export type PullRequest = {
  number: number;
  title: string;
  merged: string;
  kind: PullRequestKind;
};

/** Every pull request by teneeto merged into Expensify/App. Titles are lightly tidied. */
export const pullRequests: PullRequest[] = [
  {
    number: 26794,
    title: "Migrate SettlementButton to a function component",
    merged: "2023-09-11",
    kind: "modernising",
  },
  {
    number: 27388,
    title: "Migrate withNavigationFallback to a function component",
    merged: "2023-09-18",
    kind: "modernising",
  },
  {
    number: 27415,
    title: "Migrate withKeyboardState to a function component",
    merged: "2023-09-27",
    kind: "modernising",
  },
  {
    number: 26921,
    title: "Migrate BaseInvertedFlatList to a function component",
    merged: "2023-10-02",
    kind: "modernising",
  },
  {
    number: 26374,
    title: "Migrate a class component to a function component",
    merged: "2023-10-02",
    kind: "modernising",
  },
  {
    number: 29134,
    title: "Fix chat link tooltip showing over text",
    merged: "2023-10-12",
    kind: "interface",
  },
  {
    number: 27492,
    title: "Migrate withViewportOffsetTop to a function component",
    merged: "2023-10-12",
    kind: "modernising",
  },
  {
    number: 27857,
    title: "Migrate localFileDownload to TypeScript",
    merged: "2023-10-16",
    kind: "modernising",
  },
  { number: 28789, title: "Migrate Clipboard to TypeScript", merged: "2023-11-03", kind: "modernising" },
  {
    number: 31538,
    title: "Migrate BaseKYCWall to a function component",
    merged: "2023-12-05",
    kind: "modernising",
  },
  {
    number: 32177,
    title: "Stop new lines when creating a money request",
    merged: "2023-12-07",
    kind: "interface",
  },
  { number: 32550, title: "Add input fields for tax tracking", merged: "2024-01-03", kind: "accounting" },
  {
    number: 34094,
    title: "Fix routes for the tax rate and amount pages",
    merged: "2024-01-08",
    kind: "accounting",
  },
  { number: 35019, title: "Add a full-screen engagement modal", merged: "2024-02-07", kind: "interface" },
  {
    number: 36144,
    title: "Add a page theme to the onboarding screen",
    merged: "2024-02-08",
    kind: "interface",
  },
  {
    number: 36784,
    title: "Move policy tax rates to the policy key",
    merged: "2024-02-26",
    kind: "accounting",
  },
  { number: 33927, title: "Add edit fields for tax tracking", merged: "2024-04-02", kind: "accounting" },
  {
    number: 39675,
    title: "Fix autofocus when editing a tax amount",
    merged: "2024-04-05",
    kind: "accounting",
  },
  {
    number: 39646,
    title: "Fix tax picker selection in tax settings",
    merged: "2024-04-05",
    kind: "accounting",
  },
  { number: 39723, title: "Fix going back to the same expense", merged: "2024-04-09", kind: "interface" },
  { number: 39652, title: "Build the accounting page", merged: "2024-04-09", kind: "accounting" },
  {
    number: 39899,
    title: "Build the QuickBooks Online advanced settings",
    merged: "2024-04-22",
    kind: "accounting",
  },
  {
    number: 40716,
    title: "Connect policy data to the QuickBooks import pages",
    merged: "2024-04-24",
    kind: "accounting",
  },
  {
    number: 40718,
    title: "Connect policy data to the QuickBooks advanced pages",
    merged: "2024-04-25",
    kind: "accounting",
  },
  { number: 40443, title: "Support offline tax tracking", merged: "2024-05-13", kind: "accounting" },
  {
    number: 41520,
    title: "Handle the journal entry error when tax is on",
    merged: "2024-05-15",
    kind: "accounting",
  },
  { number: 45395, title: "Fix sending the validation code", merged: "2024-07-31", kind: "interface" },
  { number: 52021, title: "Fix the attachment menu position", merged: "2024-11-18", kind: "interface" },
  {
    number: 52752,
    title: "Fix the context menu staying open on mobile web",
    merged: "2024-11-19",
    kind: "interface",
  },
];
