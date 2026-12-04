import type { Metadata } from "next"
import { FaqSection } from "@/components/shared/faq/faq-section"
import { FreeTrialBanner } from "@/components/shared/free-trial-banner"
import { ContactSection } from "@/components/pages/support/contact-section"

export const metadata: Metadata = {
  title: "Support",
}

export default function SupportPage() {
  return (
    <div className="flex flex-col gap-20 md:gap-25 lg:gap-30 2xl:gap-37.5">
      <ContactSection />
      <FaqSection />
      <FreeTrialBanner />
    </div>
  )
}
