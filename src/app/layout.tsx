import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeLith — Creative Developer",
  description:
    "Interactive scrollytelling portfolio showcasing high-frame-rate Canvas rendering, WebGL experiments, and editorial motion systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#121212] font-sans text-zinc-100 antialiased selection:bg-amber-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
