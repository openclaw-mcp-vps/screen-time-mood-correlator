import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Screen Time Mood Correlator – Track how screen time affects your mood",
  description: "Correlates daily screen time data with mood check-ins to identify patterns and optimal usage habits."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e303b594-c072-4a7c-aac4-cd6654fd2e5a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
