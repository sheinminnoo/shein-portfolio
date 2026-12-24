import Section from "./Section";

import { github, linkedin } from "../content";

export default function Contact() {
  return (
    <Section id="Contact" title="Get in touch">
      <div
        className="
          grid gap-7
          md:grid-cols-[1fr_1.2fr_.8fr]
        "
      >
        <div>
          <small>Open to work</small>

          <h4>Shein Minn Oo</h4>

          <em className="block font-serif text-xl">
            Hertfordshire, UK
          </em>
        </div>

        <p>
          I’m looking for a junior software engineering
          role where I can work across the frontend
          and backend. If your team is hiring, I’d
          love to hear about what you’re building.
        </p>

        <div>
          <small>Find me online</small>

          <div className="byline mt-4">
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>

      <p className="hidden print:block">
        {github} · {linkedin}
      </p>
    </Section>
  );
}