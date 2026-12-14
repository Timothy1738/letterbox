import type { Metadata } from "next";

// Fonts, installed as npm packages so the site never calls Google for them
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/literata";

import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Splash from "@/components/Splash";

// "metadata" fills in the <title> and the description Google shows in search results.
export const metadata: Metadata = {
  title: {
    default: "Letterbox: Finding God in the mess",
    template: "%s | Letterbox", // other pages become e.g. "About | Letterbox"
  },
  description: "Stories and reflections for weary hearts. For Christians, and for anyone who is hurting, healing or looking for hope.",
};

// This tiny script runs before the page is drawn, so returning visitors
// never see a flash of the wrong colour mode or the splash screen again.
const beforePaint = `try{var m=localStorage.getItem('letterbox-mode');if(m)document.documentElement.dataset.mode=m;if(sessionStorage.getItem('letterbox-seen'))document.documentElement.classList.add('seen')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the script above may change data-mode before React starts,
    // and this tells React that the difference is expected.
    <html lang="en" data-mode="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
      </head>
      <body>
        <Splash />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
