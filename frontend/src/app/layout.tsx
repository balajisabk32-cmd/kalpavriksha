import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site";
import { Anek_Devanagari, Anek_Tamil, DM_Serif_Display, Fraunces, Geist, IBM_Plex_Mono } from "next/font/google";
import { LocaleProvider } from "@/components/locale-provider";
import { FeedbackLayer } from "@/components/feedback-layer";
import { ComfortBoot } from "@/components/comfort-boot";
import { ThemeBoot } from "@/components/theme-toggle";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });
// Display serif, reserved for the two headline names (wordmark + "Rooted to Rise").
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });
// Simpler display serif for the hero wordmark: elegant, but easy to read at a glance.
const titleSerif = DM_Serif_Display({ variable: "--font-title-serif", subsets: ["latin"], weight: "400", display: "swap" });
// Indian scripts load only when a page actually renders Tamil / Devanagari text.
const anekTamil = Anek_Tamil({ variable: "--font-anek-tamil", subsets: ["tamil"], preload: false });
const anekDeva = Anek_Devanagari({ variable: "--font-anek-deva", subsets: ["devanagari"], preload: false });

const TITLE = "Kalpavriksha — Free Samacheer Kalvi lessons, Class 4–12";
const DESCRIPTION = "Free Tamil Nadu State Board lessons for Classes 4–12: videos, textbook pages, exercises with answers and quizzes, in Tamil and English medium.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Kalpavriksha",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Kalpavriksha", title: TITLE, description: DESCRIPTION, url: "/", locale: "en_IN", alternateLocale: ["ta_IN"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

/** Who runs the site, for search engines (schema.org). */
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Kalpavriksha Seva Trust",
  url: SITE_URL,
  description: DESCRIPTION,
  areaServed: "Tamil Nadu, India",
  availableLanguage: ["Tamil", "English"],
};

/** Gives Google the site name to show above results instead of the bare domain. */
const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Kalpavriksha",
  alternateName: ["Kalpavriksha Seva Trust", "கல்பவிருக்ஷா"],
  url: `${SITE_URL}/`,
};

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`light ${geist.variable} ${plexMono.variable} ${fraunces.variable} ${titleSerif.variable} ${anekTamil.variable} ${anekDeva.variable}`}
    >
      <body className="min-h-svh">
        {/* Apply calm / projector / theme before the first paint so motion and colors never flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var c=JSON.parse(localStorage.getItem('kalpavriksha.comfort')||'{}');var th=localStorage.getItem('kalpavriksha.theme')||'light';var e=document.documentElement;if(c.calm===true)e.dataset.calm='true';if(c.projector===true)e.dataset.projector='true';var n=navigator;if((n.deviceMemory&&n.deviceMemory<=4)||(n.hardwareConcurrency&&n.hardwareConcurrency<=4)||(n.connection&&n.connection.saveData))e.dataset.lite='true';e.dataset.theme=th;if(th==='light'){e.classList.remove('dark');e.classList.add('light');}else{e.classList.remove('light');e.classList.add('dark');}}catch(e){}",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE) }} />
        <LocaleProvider>{children}</LocaleProvider>
        <FeedbackLayer />
        <ComfortBoot />
        <ThemeBoot />
      </body>
    </html>
  );
}
