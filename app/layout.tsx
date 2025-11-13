import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iron Hide Co. – Brand Guidelines",
  description: "Brand guidelines for Iron Hide Co.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
