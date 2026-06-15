import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Gagan Jain — Full-Stack Developer',
  description: 'Links, portfolio, and socials for Gagan Jain — Full-Stack Developer specializing in MERN, Next.js, TypeScript & GenAI.',
  openGraph: {
    title: 'Gagan Jain',
    url: 'https://gagan-jain-portfolio.vercel.app',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-[#080810] text-white min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
