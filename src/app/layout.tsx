import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PassiveAggressive.email - Professional Hostility Generator 😊💢",
  description: "Generate perfectly professional yet devastatingly passive-aggressive emails. Per my last email, as previously discussed, just following up...",
  keywords: ["passive aggressive", "email generator", "AI", "corporate", "funny", "professional"],
  authors: [{ name: "PassiveAggressive.email" }],
  openGraph: {
    title: "PassiveAggressive.email - Professional Hostility Generator",
    description: "Per my last email... Generate devastatingly polite emails",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PassiveAggressive.email 😊💢",
    description: "Generate perfectly professional yet passive-aggressive emails",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-dark min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
