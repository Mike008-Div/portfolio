import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ekekwe Divine Chukwuemeka | Full-Stack Developer",
  description:
    "Portfolio of Ekekwe Divine Chukwuemeka, a full-stack developer building scalable web and blockchain applications.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
