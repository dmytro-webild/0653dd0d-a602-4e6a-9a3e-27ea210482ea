"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterBase from "@/components/sections/footer/FooterBase";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import { Sparkles, Search, ArrowUpRight } from "lucide-react";

export default function WebAgency2Page() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="medium"
      sizing="medium"
      background="none"
      cardStyle="outline"
      primaryButtonStyle="flat"
      secondaryButtonStyle="solid"
      headingFontWeight="semibold"
    >
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
          brandName="Webild"
          navItems={[
            { name: "Work", id: "work" },
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Get Started", href: "#contact" }}
        />
        <div id="hero">
          <HeroSplitDoubleCarousel
            title="Engineering Digital Excellence"
            description="We architect sophisticated digital ecosystems that align with your business objectives and drive measurable growth."
            tag="Professional Digital Agency"
            tagIcon={Sparkles}
            tagAnimation="blur-reveal"
            background={{ variant: "downward-rays-static-grid" }}
            buttons={[
              { text: "Start Project", href: "#contact" },
              { text: "View Work", href: "#work" },
            ]}
            buttonAnimation="blur-reveal"
            carouselPosition="right"
            leftCarouselItems={[
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-1.webp?_wi=1", imageAlt: "UI UX Design - Daily Life app" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-4.webp?_wi=1", imageAlt: "UI UX Design - SaaS platform" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-6.webp", imageAlt: "UI UX Design - Luminé skincare" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-7.webp", imageAlt: "UI UX Design - Online courses" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-9.webp", imageAlt: "UI UX Design - Business coach" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-1.webp?_wi=2", imageAlt: "UI UX Design - Placeholder" },
            ]}
            rightCarouselItems={[
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-2.webp?_wi=1", imageAlt: "UI UX Design - Luxuria travel" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-5.webp", imageAlt: "UI UX Design - Dental practice" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-3.webp?_wi=1", imageAlt: "UI UX Design - AI product builder" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-8.webp", imageAlt: "UI UX Design - AI automation" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-2.webp?_wi=2", imageAlt: "UI UX Design - Placeholder" },
              { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-3.webp?_wi=2", imageAlt: "UI UX Design - Placeholder" },
            ]}
            carouselItemClassName="!aspect-[4/5]"
          />
        </div>
        <div id="services">
          <FeatureBento
            title="Core Services"
            description="Expertly crafted digital solutions for high-growth enterprises."
            textboxLayout="default"
            useInvertedBackground={true}
            animationType="blur-reveal"
            buttons={[{ text: "Consultation", href: "#contact" }]}
            buttonAnimation="blur-reveal"
            features={[
              { title: "SEO", description: "Advanced optimization to dominate search engine results.", bentoComponent: "marquee", centerIcon: Search, variant: "text", texts: ["Auditing", "Strategy", "Backlinks", "Analytics", "Performance"] },
              { title: "Web Development", description: "High-performance engineering for mission-critical web applications.", bentoComponent: "media-stack", items: [{ imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/dev-2.webp" }, { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/dev-1.webp" }, { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-1.webp?_wi=3" }] },
              { title: "Branding", description: "Developing authoritative brand identities that command market respect.", bentoComponent: "media-stack", items: [{ imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-1.webp?_wi=4" }, { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-2.webp?_wi=3" }, { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/shot-4.webp?_wi=2" }] },
            ]}
          />
        </div>
        <div id="work">
          <FeatureCardTwentySix
            title="Case Studies"
            description="Proven outcomes from our strategic partnerships."
            textboxLayout="default"
            useInvertedBackground={false}
            buttons={[{ text: "Explore Portfolio", href: "#work" }]}
            buttonAnimation="blur-reveal"
            features={[
              { title: "Umbra Skincare", description: "Luxury fragrance e-commerce", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/project-1.webp", buttonIcon: ArrowUpRight, buttonHref: "#" },
              { title: "Luxuria Travel", description: "Bespoke luxury travel experiences", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/project-2.webp", buttonIcon: ArrowUpRight, buttonHref: "#" },
              { title: "FinTech Flow", description: "Modernizing banking interfaces", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/project-3.webp", buttonIcon: ArrowUpRight, buttonHref: "#" },
              { title: "HealthSync", description: "Integrated wellness ecosystem", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/project-4.webp", buttonIcon: ArrowUpRight, buttonHref: "#" },
            ]}
          />
        </div>
        <div id="about">
            <TestimonialCardFifteen
                testimonial="The standard of professionalism at Webild is unmatched. Their strategic approach significantly improved our digital market presence."
                rating={5}
                author="— Corporate Executive Client"
                avatars={[{ src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/team-1.webp", alt: "Client" }]}
                useInvertedBackground={true}
                ratingAnimation="blur-reveal"
                avatarsAnimation="blur-reveal"
            />
        </div>
        <div id="contact">
          <ContactCenter
            tag="Inquiry"
            title="Define Your Digital Strategy"
            description="Request a professional consultation with our leadership team. We are ready to help scale your business."
            background={{ variant: "rotated-rays-static" }}
            buttonText="Submit Inquiry"
            useInvertedBackground={true}
          />
        </div>
        <FooterBase
          logoText="Webild"
          copyrightText="© 2026 | Webild Professional Services"
          columns={[
            { title: "Firm", items: [{ label: "About", href: "#about" }, { label: "Services", href: "#services" }] },
            { title: "Capabilities", items: [{ label: "Web Development", href: "#" }, { label: "SEO", href: "#" }] },
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}
