import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Blue Falcon",
  description: "BlueFalcon website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className=""
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
