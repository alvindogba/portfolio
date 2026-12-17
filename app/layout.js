import { Public_Sans } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/content";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

// One family for everything: Public Sans (the US Web Design System typeface),
// loaded as a variable font so every weight from 100–900 is available.
const sans = Public_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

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
    <html lang="en" className={sans.variable}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
