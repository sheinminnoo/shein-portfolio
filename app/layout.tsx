import type { ReactNode } from "react";
import type { Metadata } from "next";

import "@fontsource/bodoni-moda/latin-500-italic.css";
import "@fontsource/unifrakturmaguntia/latin-400.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-700.css";

import "./globals.css";

export const metadata: Metadata = {
  title: "The Kurt Times | Shein Minn Oo",
  description:
    "Software Engineer specialising in React, Next.js, TypeScript and ASP.NET Core.",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}