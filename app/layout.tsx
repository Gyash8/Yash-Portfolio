import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yash Sharma | Full Stack Developer",
  description: "Portfolio of Yash Sharma — Full Stack Developer building thoughtful web experiences with React, Next.js, PHP and WordPress.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
