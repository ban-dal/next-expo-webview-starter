import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WebView Starter",
  description: "Next.js app with Expo WebView native capability host",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
