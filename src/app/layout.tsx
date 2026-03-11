import type { Metadata } from "next";
import { Inter, Dancing_Script } from "next/font/google";
import "./globals.css";
import SunNav from "@/components/SunNav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-cursive",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "A.K | Personal Portfolio",
  description: "Personal portfolio of A.K. Explore my projects, experience, and education.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${dancingScript.variable} font-sans antialiased bg-[#fdfbf7] text-gray-800`}
      >
        <SunNav />
        {children}
      </body>
    </html>
  );
}
