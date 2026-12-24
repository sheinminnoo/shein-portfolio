import { useEffect, useRef, useState } from "react";

import {
  Clock3,
  Mail,
  Menu,
  Moon,
  Printer,
  Sun,
  X,
} from "lucide-react";

import { github, linkedin, links } from "../content";

type HeaderProps = {
  dark: boolean;
  onToggle: () => void;
};

function Dateline() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());

    tick();

    const timer = setInterval(tick, 1000);

    return () => clearInterval(timer);
  }, []);

  const format = (options: Intl.DateTimeFormatOptions) =>
    now?.toLocaleString("en-GB", {
      timeZone: "Europe/London",
      ...options,
    });

  return (
    <>
      <span className="hidden lg:block">
        {format({
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </span>

      <span
        className="
          hidden items-center gap-2
          tabular-nums lg:flex
        "
      >
        <Clock3 size={15} />

        London, UK

        {format({
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })}
      </span>
    </>
  );
}

export default function Header({
  dark,
  onToggle,
}: HeaderProps) {
  const [active, setActive] = useState<string>(links[0]);

  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function update() {
      const distance =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const current = links.filter((name) => {
        const section = document.getElementById(
          name.split(" ")[0]
        );

        return (
          section &&
          section.getBoundingClientRect().top <
            window.innerHeight * 0.36
        );
      });

      setActive(
        window.scrollY >= distance - 2
          ? "Contact"
          : current.at(-1) || links[0]
      );
    }

    update();

    window.addEventListener("scroll", update);

    const resize = new ResizeObserver(update);

    resize.observe(document.body);

    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  const navigation = links.map((name) => (
    <a
      key={name}
      className="
        whitespace-nowrap underline-offset-8
        aria-[current=location]:text-accent
        aria-[current=location]:underline
      "
      aria-current={
        active === name ? "location" : undefined
      }
      href={`#${name.split(" ")[0]}`}
      onClick={() => dialog.current?.close()}
    >
      {name}
    </a>
  ));

  return (
    <>
      <header>
        <div
          className="
            grid grid-cols-[1fr_auto_1fr]
            items-center pt-6 pb-4
            lg:pt-8 lg:pb-5
          "
        >
          <button
            className="flex w-fit items-center gap-2"
            onClick={() => dialog.current?.showModal()}
            aria-label="Open sections"
          >
            <Menu />

            <span className="hidden md:inline">
              Sections
            </span>
          </button>

          <a
            href="#Front"
            className="
              font-masthead text-[9vw]
              leading-none font-normal
              tracking-[-0.04em]
              md:text-[min(6.5vw,6.25rem)]
            "
          >
            The Kurt Times
          </a>

          <div
            className="
              flex items-center justify-end
              gap-5 print:hidden
            "
          >
            <button
              className="flex w-fit items-center gap-2"
              aria-label="Toggle dark edition"
              aria-pressed={dark}
              onClick={onToggle}
            >
              {dark ? <Sun /> : <Moon />}
            </button>

            <a
              className="
                hidden items-center gap-2
                rounded-xs bg-ink
                px-4 py-3 text-sm text-paper
                hover:bg-accent hover:text-white
                lg:flex
              "
              href={linkedin}
            >
              <Mail size={16} />
              Get in touch
            </a>
          </div>
        </div>
      </header>

      <div
        className="
          sticky top-0 z-30
          flex h-14 items-center justify-center
          border-y border-t-4
          [border-top-style:double]
          bg-paper text-sm
          lg:justify-between print:hidden
        "
      >
        <Dateline />

        <nav
          className="
            absolute left-1/2 flex
            -translate-x-1/2 gap-[3vw]
            text-[clamp(.75rem,3.4vw,1rem)]
          "
        >
          {navigation}
        </nav>
      </div>

      <dialog
        ref={dialog}
        aria-label="Portfolio sections"
        className="
          m-auto w-[min(92vw,440px)]
          border bg-paper text-ink
          backdrop:bg-black/50
        "
        onClick={(event) => {
          if (event.target === dialog.current) {
            dialog.current?.close();
          }
        }}
      >
        <div
          className="
            flex flex-col gap-5 p-7
            font-serif text-2xl
            [&>a]:border-b [&>a]:pb-2
            [&>button]:font-sans
            [&>button]:text-base
          "
        >
          <button
            className="flex w-fit items-center gap-2"
            aria-label="Close sections"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>

          <b
            className="
              font-sans text-sm uppercase
              tracking-widest text-accent
            "
          >
            In this edition
          </b>

          {navigation}

          <a href={github}>GitHub</a>

          <a href={linkedin}>LinkedIn</a>

          <button
            className="flex w-fit items-center gap-2"
            onClick={() => {
              dialog.current?.close();
              window.print();
            }}
          >
            <Printer />
            Print profile
          </button>
        </div>
      </dialog>
    </>
  );
}