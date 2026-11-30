
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Project Portfolio",
    template: "%s | Project Portfolio",
  },
  description:
    "A web development portfolio showcasing projects and applications.",
  metadataBase: new URL(
    "https://wdd430-portfolio-wdd8.vercel.app"
  ),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
