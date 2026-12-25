import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="pt-14 sm:pt-20">
      <h1 className="text-2xl font-semibold">This page doesn’t exist</h1>
      <p className="mt-4">
        The link may be old. Go to the{" "}
        <Link href="/" className="link">
          home page
        </Link>
        .
      </p>
    </main>
  );
}
