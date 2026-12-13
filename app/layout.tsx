import type { Metadata } from "next";
import { FIRST_VISIT_ONLY_LOADER, INTRO_STORAGE_KEY } from "@/lib/introConfig";
import { CartProvider } from "@/components/CartProvider";
import CartDrawer from "@/components/CartDrawer";
import FloatingContactFab from "@/components/FloatingContactFab";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bamubamboosalt.com"),
  title: {
    default: "Bamu — Artisanal Roasted Bamboo Salt",
    template: "%s | Bamu Bamboo Salt",
  },
  description:
    "Sun-dried West Sea solar salt purified inside wild 3-year bamboo and pinewood kilns up to 1,500°C+. Explore 3X, 6X, 9X Purple, and 12X Sovereign Bamboo Salt in Powder and Granules.",
  keywords: [
    "bamboo salt",
    "9X purple bamboo salt",
    "12X bamboo salt",
    "Jayeom bamboo salt",
    "roasted bamboo salt powder",
    "roasted bamboo salt granules",
    "wholesale bamboo salt",
  ],
  openGraph: {
    title: "Bamu — Artisanal Roasted Bamboo Salt",
    description:
      "Hand-packed inside wild 3-year bamboo culms and roasted up to 12 times over roaring pinewood kilns.",
    type: "website",
    siteName: "Bamu Bamboo Salt",
    images: [{ url: "/images/product-12x.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bamu — Artisanal Roasted Bamboo Salt",
    description:
      "Alkaline mineral bamboo salt across 3X, 6X, 9X Master Purple, and 12X Sovereign tiers.",
    images: ["/images/product-12x.webp"],
  },
};

const preloadBackdropCode = `var l=document.createElement("link");l.rel="preload";l.as="image";l.href="/images/forest-backdrop.webp";l.type="image/webp";document.head.appendChild(l);`;

const introInitScript = FIRST_VISIT_ONLY_LOADER
  ? `try{if(location.pathname==="/"&&!localStorage.getItem("${INTRO_STORAGE_KEY}")){document.documentElement.dataset.introPending="1";${preloadBackdropCode}}}catch(e){}`
  : `try{if(location.pathname==="/"){document.documentElement.dataset.introPending="1";${preloadBackdropCode}}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: introInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#faf8ef] text-[#14230d]">
        <CartProvider>
          <SmoothScroll />
          {children}
          <CartDrawer />
          <FloatingContactFab />
        </CartProvider>
      </body>
    </html>
  );
}
