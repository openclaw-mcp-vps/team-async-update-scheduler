import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TeamSync — Schedule team updates across timezones automatically",
  description: "Collects async updates from team members and delivers summaries when each person starts their workday. Perfect for remote team leads managing 5+ people across timezones."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fdb8e35d-25d3-40dc-b5c8-95adf5e8dd25"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
