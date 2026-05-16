"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award, TrendingUp, Wallet } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="medium"
        background="floatingGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Dashboard",
          id: "hero",
        },
        {
          name: "Invest",
          id: "pricing",
        },
        {
          name: "Assets",
          id: "product",
        },
        {
          name: "Support",
          id: "contact",
        },
      ]}
      brandName="Epay Stock"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Invest Smarter with Epay Stock"
      description="Secure, fast, and reliable digital investment platform designed for modern growth."
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-vector/banking-app-interface_23-2148594636.jpg",
          imageAlt: "Trading UI",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-tablet-with-annual-summary_1098-3525.jpg",
          imageAlt: "Growth Chart",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design-smartphone_23-2150165982.jpg",
          imageAlt: "App UI",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/data-center-manager-helps-intern-implement-ai-predictive-systems_482257-124055.jpg",
          imageAlt: "Security Shield",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/hand-with-coins_1134-201.jpg",
          imageAlt: "Wallet UI",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/market-trends-concept-with-smartphone_23-2150372425.jpg",
          imageAlt: "Dashboard",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          icon: Wallet,
          title: "Wallet Balance",
          value: "₦1,250,000",
        },
        {
          id: "m2",
          icon: TrendingUp,
          title: "Daily Earnings",
          value: "₦12,500",
        },
        {
          id: "m3",
          icon: Award,
          title: "Total Return",
          value: "₦450,000",
        },
      ]}
      title="Your Growth Stats"
      description="Real-time updates on your investment portfolio."
    />
  </div>

  <div id="product" data-section="product">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Stable Gold",
          price: "₦10k",
          imageSrc: "http://img.b2bpic.net/free-photo/rows-stacks-cryptocurrency-coins-wooden-table_211682-66.jpg",
        },
        {
          id: "p2",
          name: "Blue Chip",
          price: "₦25k",
          imageSrc: "http://img.b2bpic.net/free-photo/chart-statistics-front-side_187299-39618.jpg",
        },
        {
          id: "p3",
          name: "High Yield",
          price: "₦50k",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-graphics-assortment_23-2148991200.jpg",
        },
        {
          id: "p4",
          name: "Tech Future",
          price: "₦100k",
          imageSrc: "http://img.b2bpic.net/free-photo/person-pressing-power-button_23-2150040435.jpg",
        },
        {
          id: "p5",
          name: "Crypto Lite",
          price: "₦200k",
          imageSrc: "http://img.b2bpic.net/free-photo/bitcoin-cryptocurrency-digital-money-golden-coin-technology-business-concept_640221-102.jpg",
        },
        {
          id: "p6",
          name: "Green Energy",
          price: "₦500k",
          imageSrc: "http://img.b2bpic.net/free-photo/light-bulb-with-glass-jar-coins-stacks_23-2147931134.jpg",
        },
      ]}
      title="Available Assets"
      description="Diversify your portfolio with our secure asset options."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "a",
          badge: "Entry",
          price: "₦3,000",
          subtitle: "Daily Profit",
          features: [
            "10% ROI",
            "24/7 Support",
          ],
          buttons: [
            {
              text: "Invest",
            },
          ],
        },
        {
          id: "b",
          badge: "Silver",
          price: "₦6,000",
          subtitle: "Steady Growth",
          features: [
            "12% ROI",
            "Priority Support",
          ],
          buttons: [
            {
              text: "Invest",
            },
          ],
        },
        {
          id: "c",
          badge: "Gold",
          price: "₦12,000",
          subtitle: "Maximize Returns",
          features: [
            "15% ROI",
            "VIP Access",
          ],
          buttons: [
            {
              text: "Invest",
            },
          ],
        },
        {
          id: "d",
          badge: "Platinum",
          price: "₦30,000",
          subtitle: "Strategic Gain",
          features: [
            "20% ROI",
            "Expert Advisory",
          ],
          buttons: [
            {
              text: "Invest",
            },
          ],
        },
      ]}
      title="Investment Plans"
      description="Select a plan that fits your financial goals."
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Secure & Transparent Investing"
      buttons={[
        {
          text: "Learn More",
        },
      ]}
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Ade Johnson",
          role: "Entrepreneur",
          company: "TechHub",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-african-american-man-looking-away-with-copy-space_23-2148634105.jpg",
        },
        {
          id: "t2",
          name: "Sarah Obi",
          role: "Manager",
          company: "GrowthCorp",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-manager-ship-deck_1098-15457.jpg",
        },
        {
          id: "t3",
          name: "Kunle Adeyemi",
          role: "Trader",
          company: "Self-Employed",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/people-business-technology-concept-dark-skinned-delighted-young-male-formal-clothing-holds-modern-smart-phone-as-waits-call_273609-3444.jpg",
        },
        {
          id: "t4",
          name: "Fatima Musa",
          role: "Consultant",
          company: "BizGroup",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-cheerful-young-businesswoman_1262-20881.jpg",
        },
        {
          id: "t5",
          name: "Chidi Okoro",
          role: "Investor",
          company: "CapitalVentures",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2738.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "50K+",
          label: "Investors",
        },
        {
          value: "₦2B+",
          label: "Paid Out",
        },
        {
          value: "4.9/5",
          label: "Rating",
        },
      ]}
      title="Investor Stories"
      description="See why thousands trust Epay Stock."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How do I recharge?",
          content: "Navigate to the wallet section, click recharge, and follow payment prompts.",
        },
        {
          id: "f2",
          title: "Are my funds secure?",
          content: "Yes, we use military-grade encryption and secure banking partnerships.",
        },
        {
          id: "f3",
          title: "How long until I earn?",
          content: "Returns are credited to your dashboard daily.",
        },
        {
          id: "f4",
          title: "Can I withdraw anytime?",
          content: "Withdrawals are processed within 24 hours.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about investing with Epay Stock."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Support"
      title="Need Assistance?"
      description="Our dedicated customer care team is available 24/7 via WhatsApp or Email."
      imageSrc="http://img.b2bpic.net/free-photo/customer-care-webpage-interface-word_53876-134070.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Epay Stock"
      columns={[
        {
          title: "Platform",
          items: [
            {
              label: "Dashboard",
              href: "#hero",
            },
            {
              label: "Invest",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "WhatsApp",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
