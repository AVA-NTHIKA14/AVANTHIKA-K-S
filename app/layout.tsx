import type { Metadata } from "next";
import localFont from "next/font/local";
import { CONTENT } from "../content/content";
import ThemeProvider from "./components/ThemeProvider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
  display: "swap",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
});

const siteTitle = `${CONTENT.person.name} - Product Designer and ECE Student`;

export const metadata: Metadata = {
  metadataBase: new URL(CONTENT.seo.siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${CONTENT.person.name}`,
  },
  description: CONTENT.seo.description,
  authors: [{ name: CONTENT.person.name }],
  creator: CONTENT.person.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: CONTENT.seo.siteUrl,
    title: siteTitle,
    description: CONTENT.seo.description,
    siteName: CONTENT.person.name,
    images: [
      {
        url: CONTENT.seo.ogImage ?? "/opengraph-image",
        width: 1200,
        height: 630,
        alt: CONTENT.person.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: CONTENT.seo.description,
    images: [CONTENT.seo.ogImage ?? "/opengraph-image"],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark');}else if(t==='dark'){document.documentElement.classList.add('dark');}else{var d=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: CONTENT.person.name,
    url: CONTENT.seo.siteUrl,
    email: `mailto:${CONTENT.contact.email}`,
    sameAs: [CONTENT.contact.github, CONTENT.contact.linkedin, CONTENT.contact.mulearn],
    address: {
      "@type": "PostalAddress",
      addressLocality: CONTENT.contact.location,
    },
  };

  return (
    <html
      lang="en"
      className={`dark ${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased overflow-x-hidden relative bg-[var(--bg-canvas)] text-[var(--text-secondary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-full focus:bg-[var(--text-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--bg-canvas)] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <Navbar />
          <div id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
