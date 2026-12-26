import { Caveat, Inter, JetBrains_Mono, Space_Grotesk, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ContentProvider } from "@/context/ContentContext";
import { ToastProvider } from "@/context/ToastContext";
import { TechSupportProvider } from "@/context/TechSupportContext";
import { ThemeProvider } from "@/context/ThemeContext";
import ClientLayout from "@/components/ClientLayout";
import { SmoothScroll } from "@/components/SmoothScroll";
import React from "react";
import type { Metadata } from "next";
import { buildOrganizationJsonLd, getServerSiteContent, getSiteUrl, safeJsonLd } from "@/lib/seo-content";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-handwritten",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#050505",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://jmc-sjs.org"),
  title: {
    default: "Josephite Math Club | JMC Official",
    template: "%s | Josephite Math Club",
  },
  description: "The official platform of Josephite Math Club. Promoting analytical excellence, critical thinking, research, workshops, and mathematical olympiad spirit.",
  applicationName: "Josephite Math Club",
  appleWebApp: {
    capable: true,
    title: "Josephite Math Club",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
  keywords: [
    "Josephite Math Club",
    "JMC Official",
    "St. Joseph School Dhaka Math Club",
    "Math Club Bangladesh",
    "Mathematics Olympiad",
    "Math Research St. Joseph",
    "Academic Club Dhaka",
    "Math Competitions Dhaka",
    "SJS Math",
    "Excellence in Mathematics",
  ],
  authors: [{ name: "Josephite Math Club", url: "https://jmc-sjs.org" }],
  creator: "Josephite Math Club Panel",
  publisher: "Josephite Math Club",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Josephite Math Club | JMC Official",
    description: "Discover the world where logic meets creativity. Official news, notices, challenge problems, and events of the Josephite Math Club, active since 2015.",
    url: "https://jmc-sjs.org",
    siteName: "Josephite Math Club",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://jmc-sjs.org/images/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Josephite Math Club Official Showcase Banner",
      },
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Josephite Math Club Official Showcase Banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Josephite Math Club | JMC Official",
    description: "Explore mathematics beyond textbook formulas. Challenge problems, workshops, events, and a vibrant community.",
    images: ["https://jmc-sjs.org/images/og-image.png", "/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "9u84fdaJFeBCtbIt5KN2R8jLvL3oXe7O5stb5sWQMiE",
  },
  other: {
    "msapplication-TileColor": "#050505",
    "msapplication-config": "/browserconfig.xml",
  }
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const baseUrl = getSiteUrl();
  const siteContent = await getServerSiteContent({ skipRemote: true });
  const jsonLd = buildOrganizationJsonLd(siteContent, baseUrl);

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.MathJax = {
                loader: {
                  load: ['[tex]/physics', '[tex]/mhchem']
                },
                tex: {
                  packages: {'[+]': ['physics', 'mhchem', 'ams', 'newcommand']},
                  inlineMath: [['$', '$'], ['\\\\(', '\\\\)'], ['\\(', '\\)']],
                  displayMath: [['$$', '$$'], ['\\\\[', '\\\\]'], ['\\[', '\\]']],
                  processEscapes: true,
                  macros: {
                    dd: '{\\\\mathrm{d}}',
                    dv: ['\\\\frac{\\\\mathrm{d}#1}{\\\\mathrm{d}#2}', 2],
                    diff: ['\\\\frac{\\\\mathrm{d}#1}{\\\\mathrm{d}#2}', 2],
                    pd: ['\\\\frac{\\\\partial #1}{\\\\partial #2}', 2],
                    pdv: ['\\\\frac{\\\\partial #1}{\\\\partial #2}', 2],
                    grad: '\\\\mathbf{\\\\nabla}',
                    div: '\\\\mathbf{\\\\nabla}\\\\cdot',
                    curl: '\\\\mathbf{\\\\nabla}\\\\times'
                  }
                },
                options: {
                  enableMenu: false
                }
              };
            `
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${caveat.variable} ${cormorant.variable} antialiased bg-[#050505] text-zinc-100`}
      >
        <ThemeProvider>
          <AuthProvider>
            <ToastProvider>
              <TechSupportProvider>
                <ContentProvider>
                  <SmoothScroll>
                    <ClientLayout>{children}</ClientLayout>
                  </SmoothScroll>
                </ContentProvider>
              </TechSupportProvider>
            </ToastProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
