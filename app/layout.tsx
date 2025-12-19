import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const scout = localFont({
  src: [
    {
      path: "../public/assets/fonts/Scout-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Scout-Bold.woff",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Scout-Black.woff",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/ScoutCond-Bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-scout",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HiHo 2026",
  description: "HiHo Banner",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${scout.variable} font-primary antialiased`}>
        {children}
      </body>
    </html>
  );
}
