import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next + Tailwind + shadcn/ui on Cloudflare",
  description: "Starter on Cloudflare Workers via next-on-pages",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}