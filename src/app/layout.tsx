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
    default: "Josephite Math Club (JMC) | 8th Josephite Math Mania 2026",
    template: "%s | Josephite Math Club",
  },
  description: "8th Josephite Math Mania 2026 hosted by St. Joseph Higher Secondary School & Josephite Math Club (JMC) with Bangladesh Math Olympiad (BdMO) and Ganit School. Let Infinity Be Your Limit.",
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
    "8th Josephite Math Mania 2026",
    "Josephite Math Mania 2026",
    "Josephite Math Mania",
    "Josephite Math Club",
    "JMC",
    "JMC Official",
    "St. Joseph Higher Secondary School",
    "St. Joseph School Dhaka Math Club",
    "Bangladesh Math Olympiad",
    "BdMO",
    "Ganit School",
    "Math Olympiad regional qualification",
    "Let Infinity Be Your Limit",
    "Find-based Math Olympiad",
    "Proof-based Math Olympiad",
    "Human Calculator",
    "Calculus Bee",
    "Escape Room Math",
    "Geometry Dash Math",
    "Probability Pressure",
    "5 Minute Professor",
    "Crack the Code",
    "Sudoku",
    "Rubik's Cube Showdown",
    "Wall Magazine",
    "Math Club Bangladesh",
    "Academic Festival Dhaka",
  ],
  authors: [{ name: "Josephite Math Club", url: "https://jmc-sjs.org" }],
  creator: "Josephite Math Club Panel",
  publisher: "Josephite Math Club",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "8th Josephite Math Mania 2026 | Josephite Math Club (JMC)",
    description: "From September 24 to 26, 2026, St. Joseph Higher Secondary School proudly hosted the 8th Josephite Math Mania 2026 organized by JMC. Official academic partnership with BdMO & Ganit School featuring 22 diverse segments. Motto: 'Let Infinity Be Your Limit'.",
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
        alt: "8th Josephite Math Mania 2026 - St. Joseph Higher Secondary School",
      },
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "8th Josephite Math Mania 2026 - St. Joseph Higher Secondary School",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "8th Josephite Math Mania 2026 | Josephite Math Club",
    description: "The premier academic festival hosted by St. Joseph Higher Secondary School and JMC in partnership with BdMO & Ganit School. Let Infinity Be Your Limit.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://jmc-sjs.org/#website",
        "url": "https://jmc-sjs.org",
        "name": "Josephite Math Club",
        "alternateName": ["JMC", "SJS Math Club", "Josephite Mathematics Club", "Josephite Math Club Official"],
        "description": "The official digital platform of Josephite Math Club (JMC). Access challenge problems, news and notices, workshops, mathematics olympiad registration, and research articles.",
        "publisher": {
          "@id": "https://jmc-sjs.org/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://jmc-sjs.org/search?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "EducationalOrganization",
        "@id": "https://jmc-sjs.org/#organization",
        "name": "Josephite Math Club",
        "alternateName": "JMC",
        "url": "https://jmc-sjs.org",
        "logo": "https://jmc-sjs.org/images/logo.png",
        "description": "The official website of the Josephite Math Club. Promoting excellence in mathematics through workshops, math olympiads, research, and publications.",
        "foundingDate": "2015",
        "location": {
          "@type": "Place",
          "name": "St. Joseph Higher Secondary School",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Asad Avenue",
            "addressRegion": "Dhaka",
            "postalCode": "1207",
            "addressCountry": "Bangladesh"
          }
        },
        "sameAs": [
          "https://www.facebook.com/josephitemathclub",
          "https://jmc-sjs.org"
        ]
      },
      {
        "@type": "ItemList",
        "@id": "https://jmc-sjs.org/#sitelinks",
        "name": "Josephite Math Club Sitelinks Navigation List",
        "itemListElement": [
          {
            "@type": "SiteNavigationElement",
            "position": 1,
            "name": "About Josephite Math Club",
            "description": "Explore the history, constitution, executive panel, founder notes, and active moderator details of JMC since 2015.",
            "url": "https://jmc-sjs.org/about"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 2,
            "name": "Club notices and Announcements",
            "description": "Stay updated with the latest academic announcements, results declarations, schedule adjustments, and club notices.",
            "url": "https://jmc-sjs.org/notices"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 3,
            "name": "Events, Festivals and Olympiads",
            "description": "View details of regional and national math festivals, workshops, math workshops, and online/offline olympiad registrations.",
            "url": "https://jmc-sjs.org/events"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 4,
            "name": "Olympiad Challenge Problems",
            "description": "Engage with high-quality, monthly-updated, olympiad-grade math challenges and ascend our competitive leaderboard.",
            "url": "https://jmc-sjs.org/challenge-problems"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 5,
            "name": "Mathematical Research and Articles",
            "description": "Publish and read analytical papers, engaging calculus write-ups, combinatorics breakdowns, and articles generated by Josephites.",
            "url": "https://jmc-sjs.org/articles"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 6,
            "name": "Web Developers and Credits",
            "description": "Learn about the technical development, structural optimization, and engine behind the official JMC web workspace portal.",
            "url": "https://jmc-sjs.org/developers"
          }
        ]
      },
      {
        "@type": "Event",
        "@id": "https://jmc-sjs.org/#mathmania2026",
        "name": "8th Josephite Math Mania 2026",
        "alternateName": ["Josephite Math Mania 2026", "8th JMM 2026", "JMC Math Mania 2026"],
        "description": "From September 24 to September 26, 2026, St. Joseph Higher Secondary School proudly hosted one of the country's most anticipated academic festivals—the 8th Josephite Math Mania 2026. Organized by the Josephite Math Club (JMC), this landmark event transformed the campus into a vibrant hub for brilliant young minds, problem-solvers, and mathematical enthusiasts. A Gateway to National Excellence: A defining milestone of this year's edition was its official academic partnership with the Bangladesh Math Olympiad (BdMO) and Ganit School. Elevating the competitive stakes, top performers in the premier Math Olympiad segments secured direct qualification for the regional round of the Bangladesh Math Olympiad, seamlessly bridging institutional passion with national-level recognition. Diverse Segments and Immersive Challenges: Spanning three action-packed days, the festival featured an expansive lineup of 22 diverse segments, including 15 offline competitive events designed to test analytical depth, speed, strategic thinking, and collaboration: Individual & Intellectual Showdowns: Find-based and Proof-based Math Olympiads, IQ Test, Human Calculator, Genesis, Geometry Dash, Probability Pressure, Crack the Code, Sudoku, Rubik's Cube Showdown, 5 Minute Professor, and Calculus Bee. Team & Interactive Adventures: Escape Room, Tic-Tac-Toe, Treasure Hunt, and creative Wall Magazine displays. Driven by the motto 'Let Infinity Be Your Limit', the festival cemented St. Joseph's legacy as a premier cradle of critical thinking.",
        "startDate": "2026-09-24T08:00:00+06:00",
        "endDate": "2026-09-26T18:00:00+06:00",
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "location": {
          "@type": "Place",
          "name": "St. Joseph Higher Secondary School",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "97 Asad Avenue, Mohammadpur",
            "addressLocality": "Dhaka",
            "postalCode": "1207",
            "addressCountry": "Bangladesh"
          }
        },
        "organizer": {
          "@id": "https://jmc-sjs.org/#organization"
        },
        "sponsor": [
          {
            "@type": "Organization",
            "name": "Bangladesh Math Olympiad (BdMO)",
            "url": "https://matholympiad.org.bd"
          },
          {
            "@type": "Organization",
            "name": "Ganit School"
          }
        ],
        "offers": {
          "@type": "Offer",
          "url": "https://jmc-sjs.org/events",
          "price": "0",
          "priceCurrency": "BDT",
          "availability": "https://schema.org/InStock"
        }
      }
    ]
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
