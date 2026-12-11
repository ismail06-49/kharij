import type { Metadata } from "next";
import { Anton, Cairo } from "next/font/google";
import { CartProvider } from "./components/cart";
import { getSiteUrl } from "./lib/site-url";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  weight: "900",
  subsets: ["arabic", "latin"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "KHARIJ | Moroccan Streetwear",
    template: "%s | KHARIJ",
  },
  description:
    "Discover KHARIJ, an independent Moroccan streetwear label. Shop graphic tees, hoodies, joggers, sweatshirts, headwear, and wall art made to stand out.",
  applicationName: "KHARIJ",
  keywords: [
    "Moroccan streetwear",
    "independent clothing brand",
    "streetwear Morocco",
    "graphic tees",
    "hoodies",
  ],
  category: "fashion",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "KHARIJ",
    title: "KHARIJ | Moroccan Streetwear",
    description:
      "Independent Moroccan streetwear for those outside the ordinary.",
    locale: "en_MA",
    ...(siteUrl
      ? {
          url: siteUrl.toString(),
          images: [
            {
              url: "/Kharej Streetwear Against Concrete.png",
              alt: "KHARIJ independent Moroccan streetwear",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "KHARIJ | Moroccan Streetwear",
    description:
      "Independent Moroccan streetwear for those outside the ordinary.",
    ...(siteUrl
      ? { images: ["/Kharej Streetwear Against Concrete.png"] }
      : {}),
  },
  ...(siteUrl
    ? { alternates: { canonical: siteUrl.toString() } }
    : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
