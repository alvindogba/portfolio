import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/content";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const space = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-space" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.thesis,
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.thesis,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
