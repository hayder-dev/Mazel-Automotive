import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Mazel Automotive",
  description: "Mazel Automotive website",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}