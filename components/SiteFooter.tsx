import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#cbe970]/15 bg-[#0c1907] text-[#e4e6cf]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        <div className="space-y-4">
          <Image
            src="/images/bam-logo.png"
            alt="Bam"
            width={417}
            height={197}
            className="h-8 w-auto object-contain"
          />
          <p className="max-w-xs text-sm leading-relaxed text-[#b9c4a6]">
            Sun-dried West Sea solar salt purified inside mature 3-year wild
            bamboo and pinewood kilns—available in 3X, 6X, and Master 9X roasts.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#cbe970]">
            The Collection
          </h3>
          <ul className="space-y-2.5 text-sm text-[#cdd4be]">
            <li>
              <Link
                href="/products/3x-roasted-bamboo-salt"
                className="transition-colors hover:text-[#f6efcb]"
              >
                3X Roasted Bamboo Salt
              </Link>
            </li>
            <li>
              <Link
                href="/products/6x-roasted-bamboo-salt"
                className="transition-colors hover:text-[#f6efcb]"
              >
                6X Roasted Bamboo Salt
              </Link>
            </li>
            <li>
              <Link
                href="/products/9x-roasted-bamboo-salt"
                className="transition-colors hover:text-[#f6efcb]"
              >
                9X Roasted Bamboo Salt (Purple)
              </Link>
            </li>
            <li>
              <Link
                href="/shop"
                className="transition-colors hover:text-[#f6efcb]"
              >
                Shop All Roasts
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#cbe970]">
            Craft & Rituals
          </h3>
          <ul className="space-y-2.5 text-sm text-[#cdd4be]">
            <li>
              <Link
                href="/craft"
                className="transition-colors hover:text-[#f6efcb]"
              >
                The 9-Stage Firing Craft
              </Link>
            </li>
            <li>
              <Link
                href="/#forms"
                className="transition-colors hover:text-[#f6efcb]"
              >
                Powder vs. Granules Guide
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="transition-colors hover:text-[#f6efcb]"
              >
                About Bam & Purity
              </Link>
            </li>
            <li>
              <Link
                href="/bulk-orders"
                className="transition-colors hover:text-[#f6efcb]"
              >
                Bulk & Wholesale Orders
              </Link>
            </li>
            <li>
              <Link
                href="/checkout"
                className="transition-colors hover:text-[#f6efcb]"
              >
                Checkout
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#cbe970]">
            Mineral Standards
          </h3>
          <ul className="space-y-2 text-sm text-[#b9c4a6]">
            <li>Wild 3-Year Bamboo Culms</li>
            <li>Resinous Red Pinewood Kilns</li>
            <li>Hwangto Yellow-Clay Sealed</li>
            <li>Zero Bleach • Zero Microplastics</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#cbe970]/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-2 px-5 py-5 text-xs text-[#9ba889] sm:flex-row sm:items-center sm:px-8">
          <span>&copy; 2026 Bam Bamboo Salt. Crafted from Forest & Fire.</span>
          <span>Powder & Granules • 3X / 6X / 9X</span>
        </div>
      </div>
    </footer>
  );
}
