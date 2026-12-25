import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { Chapter } from "@/components/story/chapter";
import { Profile } from "@/components/story/profile";
import {
  CityScene,
  CoverBack,
  CoverFront,
  FestivalScene,
  FieldsScene,
  IslandScene,
  MarketScene,
  SeaBack,
  SeaFront,
} from "@/components/story/scenes";
import { StoryMotion } from "@/components/story/story-motion";
import { TownScene } from "@/components/story/town-scene";
import { site } from "@/lib/site";
import { story } from "@/lib/story";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const scenes: Record<string, ReactNode> = {
  seychelles: <IslandScene />,
  lagos: <MarketScene />,
  budapest: <FieldsScene />,
  wroclaw: <TownScene />,
  clooza: <FestivalScene />,
  today: <CityScene />,
};

function CoverTitle() {
  return (
    <div className="layer" style={{ "--order": 2 } as CSSProperties}>
      <h1 id="cover-title" aria-label="Eto Olei" className="cover-title">
        {[..."Eto Olei"].map((letter, index) =>
          letter === " " ? (
            <span key={index} className="gap" />
          ) : (
            <span key={index} aria-hidden className="letter" style={{ "--letter": index } as CSSProperties}>
              {letter}
            </span>
          ),
        )}
      </h1>
    </div>
  );
}

export default function HomePage() {
  return (
    <main id="main">
      <StoryMotion />

      <div>
        <Chapter
          id="cover"
          labelledBy="cover-title"
          sky={["#8fd6ee", "#101a3d"]}
          scene={
            <>
              <CoverBack />
              <CoverTitle />
              <div className="layer" style={{ "--order": 3 } as CSSProperties}>
                <Profile />
              </div>
              <CoverFront />
            </>
          }
        >
          <div className="grid items-center gap-x-16 gap-y-4 lg:grid-cols-2">
            <div>
              <p className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight">
                Senior React Native and React engineer
              </p>
              <p className="mt-2 max-w-[34rem]">
                I live in Abuja, Nigeria. This is the story of the apps I’ve helped build, told in six short
                chapters.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={`#${story[0].id}`}>Start the story</ButtonLink>
              <ButtonLink href={site.cv} variant="outline">
                Read my CV
              </ButtonLink>
            </div>
          </div>
        </Chapter>

        {story.map((chapter, index) => (
          <Chapter
            key={chapter.id}
            id={chapter.id}
            labelledBy={`${chapter.id}-title`}
            sky={chapter.sky}
            scene={scenes[chapter.id]}
          >
            <div className="grid gap-x-16 gap-y-3 lg:grid-cols-2">
              <div>
                <p className="font-semibold text-accent">
                  Chapter {index + 1}, {chapter.year === "Now" ? "today" : chapter.year}
                </p>
                <h2 id={`${chapter.id}-title`} className="mt-1 text-[clamp(1.75rem,3.6vw,3rem)]">
                  {chapter.title}
                </h2>
              </div>
              <div>
                <p className="font-semibold">
                  {chapter.role}
                  <span className="block font-normal text-muted">{chapter.company}</span>
                </p>
                <p className="mt-2 max-w-[36rem]">{chapter.text}</p>
                {chapter.links.map(({ label, href }) => (
                  <a key={href} href={href} className="link mt-1 inline-block py-1.5 font-semibold">
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </Chapter>
        ))}

        <Chapter
          id="ending"
          labelledBy="ending-title"
          sky={["#ffd9a8", "#0d1f45"]}
          scene={
            <>
              <SeaBack />
              <div className="layer" style={{ "--order": 3 } as CSSProperties}>
                <Image
                  src="cutout-lookout"
                  alt="Eto in a white T-shirt, shading his eyes and looking out to sea"
                  width={448}
                  height={984}
                  sizes="280px"
                  className="lookout"
                />
              </div>
              <SeaFront />
            </>
          }
        >
          <div className="grid items-center gap-x-16 gap-y-4 lg:grid-cols-2">
            <div>
              <h2 id="ending-title" className="text-[clamp(1.75rem,3.6vw,3rem)]">
                The next page is blank
              </h2>
              <p className="mt-2 max-w-[34rem]">
                If you have a role, a project or a talk in mind, we could write it together.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href="#contact">Write to me</ButtonLink>
              <ButtonLink href={site.cv} variant="outline">
                Read my CV
              </ButtonLink>
            </div>
          </div>
        </Chapter>
      </div>

      <nav
        aria-label="Chapters"
        className="chapter-list fixed top-1/2 right-3 z-20 -translate-y-1/2 max-xl:hidden"
      >
        <ol className="rounded-2xl bg-paper p-1.5 shadow-lg">
          {story.map(({ id, year, title }) => (
            <li key={id}>
              <a href={`#${id}`} data-chapter-link={id} aria-label={`${year}: ${title}`}>
                {year}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="band relative z-[1] scroll-mt-10 bg-paper-deep"
      >
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2 id="contact-title" className="text-[clamp(2rem,4.4vw,3.25rem)]">
              Write to me
            </h2>
            <p className="mt-5 max-w-[32rem]">Send a message here, or email me directly.</p>
            <a href={`mailto:${site.email}`} className="link mt-3 inline-block py-2 text-lg font-semibold">
              {site.email}
            </a>
            <p className="mt-6">
              In a hurry? See{" "}
              <Link href="/projects" className="link font-semibold">
                my projects
              </Link>{" "}
              or{" "}
              <Link href="/about" className="link font-semibold">
                my full job history
              </Link>
              .
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
