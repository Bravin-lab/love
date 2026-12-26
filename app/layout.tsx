import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A little something for you ♡",
  description: "A tiny page with a not-so-tiny confession.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}