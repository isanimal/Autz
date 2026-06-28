import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Praga Cigars Lab",
  description: "Local mini storefront security lab.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
