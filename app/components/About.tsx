"use client";

import Image from "next/image";

import {
  BookOpen,
  BriefcaseBusiness,
} from "lucide-react";

import {
  motion,
  useSpring,
  useReducedMotion,
} from "framer-motion";

export default function About() {
  const rotateX = useSpring(0);
  const rotateY = useSpring(0);

  const reduced = useReducedMotion();

  return (
    <section
      id="About"
      aria-label="About me"
      className="
        grid items-center gap-6 py-8
        md:grid-cols-2 md:gap-0 md:px-[1.5%]
        lg:py-[4vw]
      "
    >
      <motion.div
        initial={{ y: 15 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <div
          className="
            flex items-center gap-3
            text-sm font-bold uppercase
            tracking-widest text-accent
            before:h-0.5 before:w-9
            before:bg-current
          "
        >
          About me
        </div>

        <h1
          className="
            mt-4 font-serif text-[16vw]
            font-bold leading-[1.08]
            tracking-[-0.054em]
            md:text-[min(8.4vw,8.1rem)]
          "
        >
          Hi, I’m Kurt.
        </h1>

        <h2
          className="
            font-display text-[8vw]
            font-medium italic leading-[1.3]
            tracking-[-0.06em]
            md:text-[min(3.9vw,3.8rem)]
          "
        >
          Software Engineer
        </h2>

        <div
          className="
            my-4 max-w-[50ch]
            space-y-3 md:w-[90%] xl:text-lg
          "
        >
          <p>
            I’m <strong>Shein Minn Oo</strong>, a
            developer from Myanmar studying for an
            MSc in Advanced Computer Science at the
            University of Hertfordshire, UK.
          </p>

          <p>
            I build responsive interfaces with React
            and Next.js, develop APIs with C# and
            ASP.NET Core, and take web applications
            from design to deployment.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <motion.a
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="press-button bg-ink text-paper"
            href="#Projects"
          >
            <BookOpen size={18} />

            View projects
          </motion.a>

          <motion.a
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="press-button"
            href="#Experience"
          >
            <BriefcaseBusiness size={18} />

            Experience
          </motion.a>
        </div>
      </motion.div>

      <motion.figure
        style={{
          rotateX,
          rotateY,
          transformPerspective: 900,
        }}
        onPointerMove={(event) => {
          if (
            reduced ||
            event.pointerType !== "mouse"
          ) {
            return;
          }

          const rect =
            event.currentTarget.getBoundingClientRect();

          rotateX.set(
            (0.5 -
              (event.clientY - rect.top) / rect.height) *
              10
          );

          rotateY.set(
            ((event.clientX - rect.left) / rect.width -
              0.5) *
              10
          );
        }}
        onPointerLeave={() => {
          rotateX.set(0);
          rotateY.set(0);
        }}
        className="
          mx-auto w-[94%]
          mix-blend-multiply md:w-full
          dark:mix-blend-screen
        "
      >
<Image
  src="/press.png"
  alt="Vintage computer printed in black ink"
  width={1536}
  height={1024}
  loading="eager"
  fetchPriority="high"
  sizes="(max-width: 768px) 100vw, 50vw"
  className="h-auto w-full dark:invert"
/>
      </motion.figure>
    </section>
  );
}