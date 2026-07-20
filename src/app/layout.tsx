import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FidexCode | Web Developer for Startups and Businesses",
  description:
    "fidexCode is a web developer. He specializes in helping businesses, start-ups, and independent creators build profitable web apps.",
  keywords: [
    "Next.js developer",
    "TypeScript developer",
    "freelance web developer",
    "startup MVP developer",
    "Tailwind CSS developer",
    "Web developer",
    "Web designer",
  ],
  openGraph: {
    title: "FidexCode | Web Developer",
    description:
      "Fast, scalable, modern web applications for startups, small businesses, and remote teams.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
