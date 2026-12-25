import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-orange">
      <Header />
      <main id="main" className="shell py-20">
        <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] leading-none">This page doesn’t exist</h1>
        <p className="mt-6 text-xl">
          The link may be old. Go to the{" "}
          <Link href="/" className="link font-semibold">
            home page
          </Link>{" "}
          or see{" "}
          <Link href="/projects" className="link font-semibold">
            my projects
          </Link>
          .
        </p>
      </main>
    </div>
  );
}
