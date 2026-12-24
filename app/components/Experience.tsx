import Image from "next/image";

import Section from "./Section";

import { github } from "../content";

export default function Experience() {
  return (
    <Section id="Experience" title="Experience">
      <div
        className="
          grid items-center gap-8
          md:grid-cols-2
          lg:grid-cols-[1.2fr_1fr_.86fr]
        "
      >
        <article className="space-y-3">
          <small>Independent client project</small>

          <h4>Student Choice Education</h4>

          <em className="block font-serif text-xl">
            Full-Stack Developer
          </em>

          <p>
            I independently built and deployed a
            platform that helps international
            students find UK universities, explore
            scholarships and check their eligibility.
          </p>

          <p>
            I used Next.js and TypeScript to validate
            enquiries on the server, record them in
            Google Sheets and send email confirmations
            to students and staff.
          </p>

          <div className="byline mt-4">
            <a
              href="https://studentchoiceeducation.co.uk/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live website
            </a>

            <a
              href={`${github}/student-choice-education`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub
            </a>
          </div>
        </article>

        <div
          className="
            order-first overflow-hidden
            mix-blend-multiply
            md:order-none
            dark:mix-blend-screen
            print:hidden
          "
        >
<Image
  src="/college.png"
  alt="British university courtyard illustration"
  width={1672}
  height={941}
  loading="lazy"
  sizes="(max-width: 768px) 100vw, 33vw"
  className="
    h-auto w-full object-cover
    motion-safe:transition-transform
    motion-safe:duration-700
    motion-safe:hover:scale-105
    md:h-80 dark:invert
  "
/>
        </div>

        <article
          className="
            space-y-3 self-stretch
            border-t pt-6
            md:col-span-2
            lg:col-span-1
            lg:border-t-0 lg:border-l
            lg:pt-0 lg:pl-7
          "
        >
          <small>Industry placement</small>

          <h4>KBZ Bank</h4>

          <em className="block font-serif text-xl">
            Software Engineering Intern
          </em>

          <p>
            At KBZ Bank, I worked on React interfaces
            and backend development using C# and .NET.
          </p>

          <p>
            This experience strengthened my
            understanding of frontend and backend
            integration within a professional banking
            environment.
          </p>
        </article>
      </div>
    </Section>
  );
}