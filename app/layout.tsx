import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Negative Keyword Miner — Stop Wasting Google Ads Budget",
  description: "Upload your Google Ads search query report and instantly discover negative keywords to cut wasted spend."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="88856f52-2fb1-4ab7-9a68-0ca383ed9555"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
