import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ALLOW_INDEXING } from "@/lib/config";
import { company } from "@/data/site";
import { ScrollEngine } from "@/components/providers/ScrollEngine";
import { TransitionProvider } from "@/components/providers/TransitionProvider";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { ScrollProgress } from "@/components/animation/ScrollProgress";
import { CustomCursor } from "@/components/animation/CustomCursor";

/* Self-hosted variable fonts (no runtime requests to Google). */
const space = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space",
  weight: "300 700",
  display: "swap",
});
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${company.name} - Technology that moves businesses forward`,
    template: `%s - ${company.name}`,
  },
  description:
    "Fortune Techcorp engineers digital products, creates intelligent systems and delivers technology solutions - and builds independent technology ventures.",
  robots: ALLOW_INDEXING
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light dark",
};

/**
 * Runs before first paint. Mirrors lib/motion-store.ts so CSS variants
 * (full:/calm:/still:) and the hidden-until-revealed states are correct
 * from the first frame. Keep the media queries in sync with lib/motion.ts.
 */
const motionInit = `(function(){try{var d=document.documentElement,m=function(q){return window.matchMedia(q).matches};var r=m('(prefers-reduced-motion: reduce)');var t=r?'reduced':m('(min-width: 1024px) and (hover: hover) and (pointer: fine)')?'full':window.innerWidth>=768?'lite':'minimal';d.setAttribute('data-motion',t);d.classList.add('js');if(r)d.classList.add('reduced')}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${space.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionInit }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ScrollEngine>
          <TransitionProvider>
            <SiteChrome />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
            <ScrollProgress />
            <BackToTop />
            <CustomCursor />
          </TransitionProvider>
        </ScrollEngine>
      </body>
    </html>
  );
}
