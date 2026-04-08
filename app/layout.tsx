import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "The Sovereign Archive",
  description: "Legal Portfolio",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className="ui-bg-app ui-text-primary">{children}</body>
    </html>
  );
}
