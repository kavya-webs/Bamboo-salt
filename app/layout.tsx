import type { Metadata } from "next";
import { FIRST_VISIT_ONLY_LOADER, INTRO_STORAGE_KEY } from "@/lib/introConfig";
import { CartProvider } from "@/components/CartProvider";
import CartDrawer from "@/components/CartDrawer";
import FloatingContactFab from "@/components/FloatingContactFab";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bamubamboosalt.com"),
  title: "Bamu — Artisanal Roasted Bamboo Salt",
  description:
    "Sun-dried sea salt purified inside wild 3-year bamboo and pinewood kilns. Explore 3X, 6X, and 9X Roasted Bamboo Salt in Powder and Granules.",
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
