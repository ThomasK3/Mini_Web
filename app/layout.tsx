import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Babryze | Authentic Korean Restaurant in Prague",
  description: "Craving some Korean BBQ? Join us for a feast of flavors! Authentic Korean cuisine at multiple locations in Prague - Nové město, Vinohrady, and Manifesto.",
  keywords: ["Korean restaurant", "Korean BBQ", "Prague", "Korean food", "Babryze", "Korean cuisine", "hotpot", "jjigae"],
  openGraph: {
    title: "Babryze | Authentic Korean Restaurant in Prague",
    description: "Craving some Korean BBQ? Join us for a feast of flavors!",
    type: "website",
    url: "https://www.babryze.cz/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Jockey+One&family=Sriracha&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased font-jockey">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
