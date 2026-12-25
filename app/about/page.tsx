import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { Experience } from "@/components/experience";
import { Header } from "@/components/header";
import { skills } from "@/lib/experience";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Eto Olei’s background: more than 8 years of frontend and mobile work at SeamlessHR, Callstack, Bene Studio and others.",
  alternates: { canonical: "/about" },
};

const photos = [
  { src: "eto-stairs", alt: "Eto walking down a staircase under a large glass roof with trees" },
  { src: "eto-coast", alt: "Eto on a coastal road, looking out over green hills and the sea" },
];

export default function AboutPage() {
  return (
    <>
      <div className="bg-orange">
        <Header current="/about" />
      </div>
      <main id="main">
        <div className="bg-orange">
          <div className="shell grid gap-10 pt-10 sm:pt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <div className="lg:pb-20">
              <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] leading-none">About me</h1>
              <div className="mt-6 max-w-[38rem] space-y-5 text-lg">
                <p>
                  I’m Etotaziba Olei, but most people call me Eto. I’m a senior software engineer based in
                  Abuja, Nigeria, and I’ve been building for the web and mobile since 2018.
                </p>
                <p>
                  Most of my work is in React Native and TypeScript. When a feature needs it, I also work in
                  Kotlin, Java, Swift and Objective-C. I’ve led frontend teams, set up architecture for new
                  products and helped new engineers settle in.
                </p>
                <p>
                  I enjoy open source and teaching. I’ve contributed to Expensify, React Navigation and React
                  Native Paper, and I’ve given workshops on React and app performance for teams at Amazon,
                  General Motors and AutoZone.
                </p>
                <p>
                  I’ve worked with teams in Poland, Hungary and Seychelles as well as Nigeria. I love to
                  travel, and I like working from new places.
                </p>
              </div>
              <ButtonLink href={site.cv} className="mt-8">
                Read my CV
              </ButtonLink>
            </div>
            <Image
              src="eto-sea"
              alt="Eto in a white T-shirt, shading his eyes and looking out over a turquoise sea"
              width={1280}
              height={1707}
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              className="aspect-[4/5] w-full self-end object-cover object-[50%_85%]"
            />
          </div>
        </div>

        <section aria-labelledby="skills" className="band bg-aubergine text-paper">
          <div className="shell">
            <h2 id="skills" className="text-section">
              What I work with
            </h2>
            <dl className="mt-10 border-t border-lilac/40">
              {skills.map(({ label, items }) => (
                <div
                  key={label}
                  className="grid gap-1 border-b border-lilac/40 py-5 md:grid-cols-[1fr_2.4fr]"
                >
                  <dt className="text-lilac">{label}</dt>
                  <dd className="text-xl">{items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="experience" className="shell band">
          <h2 id="experience" className="text-section mb-10">
            Where I’ve worked
          </h2>
          <Experience />
          <h2 className="mt-16 text-2xl">Education</h2>
          <p className="mt-3 font-semibold">BSc, Computer Science and Informatics</p>
          <p className="text-muted">Federal University Otuoke, Nigeria, 2016 to 2021</p>
        </section>

        <div className="grid sm:grid-cols-2">
          {photos.map(({ src, alt }) => (
            <Image
              key={src}
              src={src}
              alt={alt}
              width={1280}
              height={1707}
              sizes="(min-width: 640px) 50vw, 100vw"
              className="aspect-square w-full object-cover"
            />
          ))}
        </div>
      </main>
    </>
  );
}
