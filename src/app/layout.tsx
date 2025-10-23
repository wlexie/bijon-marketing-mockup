import "./globals.css";
import { Outfit } from "next/font/google";
import { ReactNode } from "react";

const outfit = Outfit({
  subsets: ["latin"], // Specify the necessary subsets
  display: "swap", // Optional: Controls font loading behavior
});

export const metadata = {
  title: "Bijon Marketing Mockup",
  description:
    "Modern mockup built with Next.js, Tailwind and Framer Motion (dark mode)",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={outfit.className}>{children}</body>
    </html>
  );
}
