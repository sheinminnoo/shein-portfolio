"use client";

import { Printer } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="
        flex flex-wrap items-center gap-6
        border-t-4 border-double
        py-7 text-sm
      "
    >
      <a
        href="#Front"
        className="
          mr-auto w-full
          font-masthead text-3xl
          font-normal sm:w-auto
        "
      >
        The Kurt Times
      </a>

      <button
        className="flex items-center gap-2"
        onClick={() => window.print()}
      >
        <Printer size={17} />

        Print profile
      </button>

      <a href="#Front">
        Back to top
      </a>
    </footer>
  );
}