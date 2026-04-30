import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CursorWrapper from "../components/CursorWrapper";
import SmoothScrollWrapper from "../components/SmoothScrollWrapper";
import { brand } from "../brand";

export const metadata = {
  title:       `${brand.name} — ${brand.tagline}`,
  description: brand.subtagline,
  keywords:    "group trip planning app india, split expenses travel, goa trip planner, tripeee app",
  openGraph: {
    title:       `${brand.name} — ${brand.tagline}`,
    description: brand.subtagline,
    type:        "website",
    url:         "https://tripeee.app",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body style={{ overflowX: "hidden" }}>
        <SmoothScrollWrapper>
          <CursorWrapper />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollWrapper>
      </body>
    </html>
  );
}
