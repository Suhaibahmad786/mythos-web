import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mythos Archive",
  description:
    "Mythos Archive is a scholarly mythology app for deep exploration, guided learning paths, and source-aware research.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-mythos-bg-primary font-sans text-mythos-text-primary">
        {children}
      </body>
    </html>
  );
}
