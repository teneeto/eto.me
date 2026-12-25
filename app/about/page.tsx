import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { Experience } from "@/components/experience";
import { skills } from "@/lib/experience";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Eto Olei’s background: more than 8 years of frontend and mobile work at SeamlessHR, Callstack, Bene Studio and others.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <main id="main">
        <div>
          <div className="shell grid items-start gap-x-16 gap-y-12 pt-20 pb-20 sm:pt-28 lg:grid-cols-[1.45fr_1fr] lg:pb-32">
            <div>
              <h1 className="text-title">About me</h1>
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
              alt="Eto on a pier, shading his eyes and looking out over a turquoise sea"
              width={1280}
              height={1707}
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              className="aspect-[4/5] w-full object-cover object-[50%_85%]"
            />
          </div>
        </div>

        <section aria-labelledby="skills" className="band bg-raised">
          <div className="shell">
            <h2 id="skills" className="text-section">
              What I work with
            </h2>
            <dl className="mt-10 border-t border-line">
              {skills.map(({ label, items }) => (
                <div key={label} className="grid gap-1 border-b border-line py-5 md:grid-cols-[1fr_2.4fr]">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-xl">{items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="experience" className="shell band">
          <h2 id="experience" className="text-section mb-10">
            Experience
          </h2>
          <Experience />
          <h2 className="mt-20 text-[1.75rem]">Education</h2>
          <p className="mt-3 font-semibold">BSc, Computer Science and Informatics</p>
          <p className="text-muted">Federal University Otuoke, Nigeria, 2016 to 2021</p>
        </section>
      </main>
    </>
  );
}
