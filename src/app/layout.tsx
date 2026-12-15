import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Commerce — thoughtful goods, simply ordered",
  description: "A starter storefront built with Next.js, TypeScript, PostgreSQL, and Prisma.",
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
