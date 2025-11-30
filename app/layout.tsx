import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bay State Door Pros | Professional Door Installation in Eastern Massachusetts",
  description: "Expert residential door installation serving Greater Boston, North Shore, South Shore, and Worcester areas. Specializing in entry doors, patio doors, interior doors, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-100">
        {children}
      </body>
    </html>
  );
}
