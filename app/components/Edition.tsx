"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  MotionConfig,
  motion,
  useMotionValue,
  useSpring,
  useScroll,
} from "framer-motion";

import Header from "./Header";

type EditionProps = {
  children: ReactNode;
};

const springConfig = {
  stiffness: 550,
  damping: 32,
  mass: 0.8,
};

const THEME_KEY = "edition";
const THEME_EVENT = "edition-theme-change";

// Theme management

function getThemeSnapshot(): boolean {
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedTheme === "dark") return true;

  if (savedTheme === "light") return false;

  return window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;
}

function getServerThemeSnapshot(): boolean {
  return false;
}

function subscribeTheme(callback: () => void) {
  const mediaQuery = window.matchMedia(
    "(prefers-color-scheme: dark)"
  );

  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);

  mediaQuery.addEventListener("change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);

    mediaQuery.removeEventListener("change", callback);
  };
}

function useTheme() {
  const dark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  function toggleTheme() {
    localStorage.setItem(
      THEME_KEY,
      dark ? "light" : "dark"
    );

    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return {
    dark,
    toggleTheme,
  };
}

// Custom cursor

function Cursor() {
  const x = useMotionValue(-60);
  const y = useMotionValue(-60);

  const left = useSpring(x, springConfig);
  const top = useSpring(y, springConfig);

  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (pointer: fine)"
    );

    const controller = new AbortController();

    const options = {
      signal: controller.signal,
    };

    const root = document.documentElement;

    function handlePointerMove(event: PointerEvent) {
      if (
        !mediaQuery.matches ||
        event.pointerType !== "mouse"
      ) {
        return;
      }

      x.set(event.clientX - 12);
      y.set(event.clientY - 12);

      const isInteractive =
        event.target instanceof Element &&
        Boolean(
          event.target.closest(
            "a, button, summary, input, textarea, select"
          )
        );

      setHover(isInteractive);
    }

    function handlePointerDown() {
      if (!mediaQuery.matches) return;

      setDown(true);
    }

    function handlePointerUp() {
      setDown(false);
    }

    function resetCursor() {
      x.set(-60);
      y.set(-60);

      setHover(false);
      setDown(false);
    }

    root.addEventListener(
      "pointermove",
      handlePointerMove,
      options
    );

    root.addEventListener(
      "pointerdown",
      handlePointerDown,
      options
    );

    root.addEventListener(
      "pointerup",
      handlePointerUp,
      options
    );

    root.addEventListener(
      "pointercancel",
      handlePointerUp,
      options
    );

    root.addEventListener(
      "pointerleave",
      resetCursor,
      options
    );

    window.addEventListener(
      "blur",
      resetCursor,
      options
    );

    mediaQuery.addEventListener(
      "change",
      resetCursor,
      options
    );

    return () => controller.abort();
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: left,
        y: top,
      }}
      animate={{
        scale: down ? 0.65 : hover ? 1.55 : 1,
        opacity: hover ? 1 : 0.7,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25,
      }}
      className="
        pointer-events-none
        fixed top-0 left-0 z-50
        hidden size-6
        border-x border-ink/70
        motion-safe:pointer-fine:block
        print:hidden
      "
    />
  );
}

// Main edition component

export default function Edition({
  children,
}: EditionProps) {
  const { dark, toggleTheme } = useTheme();

  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="Front"
        className={`
          paper min-h-screen
          bg-paper text-ink
          transition-colors duration-300
          motion-reduce:transition-none
          ${dark ? "night" : ""}
        `}
      >
        <div className="mx-auto w-[90%] max-w-[1380px]">
          {/* Custom cursor */}
          <Cursor />

          {/* Reading progress */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleX: progress,
            }}
            className="
              pointer-events-none
              fixed inset-x-0 top-0 z-40
              h-0.5 origin-left
              bg-accent
              print:hidden
            "
          />

          {/* Navigation */}
          <Header
            dark={dark}
            onToggle={toggleTheme}
          />

          {/* Page content */}
          {children}
        </div>
      </div>
    </MotionConfig>
  );
}