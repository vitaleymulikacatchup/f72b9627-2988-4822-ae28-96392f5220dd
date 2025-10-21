"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofTwo from '@/components/sections/socialProof/SocialProofTwo';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Award, Car, CreditCard, Handshake, Mail, MessageCircle, Star, ThumbsUp, TrendingUp } from "lucide-react";

const assetMap: { id: string; url: string; alt?: string }[] = [
  {"id":"hero-car","url":"https://images.pexels.com/photos/12982564/pexels-photo-12982564.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A sleek silver luxury sports car parked in a lot, showcasing elegant design and speed."},
  {"id":"about-image","url":"https://images.pexels.com/photos/11054324/pexels-photo-11054324.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Red SUV showcased in a stylish showroom with geometric lighting and marble walls."},
  {"id":"feature-1","url":"https://images.pexels.com/photos/6963857/pexels-photo-6963857.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A woman manages finances at home, using a laptop and calculator on a wooden desk."},
  {"id":"feature-2","url":"https://images.pexels.com/photos/2244746/pexels-photo-2244746.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Mechanic skillfully repairing car undercarriage in outdoor setting with tools."},
  {"id":"feature-3","url":"https://images.pexels.com/photos/6169641/pexels-photo-6169641.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Two workers handling packages and organizing stock in a warehouse setting."},
  {"id":"product-1","url":"https://images.pexels.com/photos/7925480/pexels-photo-7925480.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Front view of a luxury red sports car parked in an urban setting. Sleek and modern design."},
  {"id":"product-2","url":"https://images.pexels.com/photos/1734817/pexels-photo-1734817.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Father teaching son photography in a snowy mountain landscape."},
  {"id":"product-3","url":"https://images.pexels.com/photos/3541743/pexels-photo-3541743.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Sleek black luxury car parked outdoors under a modern urban bridge in Sacramento."},
  {"id":"testimonial-1","url":"https://images.pexels.com/photos/34326362/pexels-photo-34326362.png?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A cheerful woman organizing envelopes in a modern mailroom setting."},
  {"id":"testimonial-2","url":"https://images.pexels.com/photos/34389929/pexels-photo-34389929.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Free stock photo of 12th architecture, active man, american classic"},
  {"id":"testimonial-3","url":"https://images.pexels.com/photos/8424883/pexels-photo-8424883.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Elegant senior woman in a brown blazer holding a notebook against a gray background."},
  {"id":"testimonial-4","url":"https://images.pexels.com/photos/34346054/pexels-photo-34346054.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Portrait of a young man holding a camera outdoors, with blurred background."},
  {"id":"microsoft-logo","url":"https://images.pexels.com/photos/10142683/pexels-photo-10142683.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Interior view of Microsoft office with logo on wooden wall in Brussels, Belgium."},
  {"id":"google-logo","url":"https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A vibrant retro Apple logo with rainbow colors on a sleek black background."},
  {"id":"apple-logo","url":"https://images.pexels.com/photos/9949426/pexels-photo-9949426.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Vibrant Apple logo design featuring rainbow colors on a white background."},
  {"id":"amazon-logo","url":"https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A vibrant retro Apple logo with rainbow colors on a sleek black background."},
  {"id":"tesla-logo","url":"https://images.pexels.com/photos/2449452/pexels-photo-2449452.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Tesla factory with parked cars during sunset, showcasing modern automotive industry vibes."},
  {"id":"bmw-logo","url":"https://images.pexels.com/photos/18234150/pexels-photo-18234150.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Detail shot of a Ford car hood showcasing the logo and reflections on the glossy surface."},
  {"id":"mercedes-logo","url":"https://images.pexels.com/photos/104372/pexels-photo-104372.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Elegant Mercedes Benz logo on a tall sign with a bright blue sky background."},
  {"id":"contact-image","url":"https://images.pexels.com/photos/22890762/pexels-photo-22890762.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Night view of a neon-lit car dealership in Des Moines, Iowa, USA."}
];

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Inventory", id: "inventory" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Elite Motors"
          button={{
            text: "Schedule Test Drive",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Find Your Perfect Vehicle Today"
          description="Browse our premium selection of new and certified pre-owned vehicles. Experience excellence in automotive sales with competitive financing and outstanding service."
          tag="Premium Dealer"
          tagIcon={Award}
          buttons={[
            { text: "View Inventory", href: "inventory" },
            { text: "Schedule Visit", href: "contact" }
          ]}
          imageSrc={assetMap.find(a => a.id === "hero-car")?.url ?? "/public/images/placeholder.webp"}
          imageAlt={assetMap.find(a => a.id === "hero-car")?.alt ?? "Luxury car showroom"}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="With over 20 years of experience, Elite Motors has been the trusted choice for discerning car buyers seeking quality, reliability, and exceptional service in every vehicle purchase"
          buttons={[
            { text: "Learn More", href: "about" },
            { text: "Contact Us", href: "contact" }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardOne
          title="Why Choose Elite Motors"
          description="We provide comprehensive automotive solutions to make your car buying experience seamless and enjoyable"
          tag="Our Services"
          tagIcon={Star}
          features={[
            {
              title: "Flexible Financing",
              description: "Competitive rates and flexible payment options tailored to your budget and credit situation",
              imageSrc: assetMap.find(a => a.id === "feature-1")?.url ?? "/public/images/placeholder.webp",
              imageAlt: assetMap.find(a => a.id === "feature-1")?.alt ?? "Car financing options"
            },
            {
              title: "Expert Service Center",
              description: "Full-service maintenance and repair facility with certified technicians and genuine parts",
              imageSrc: assetMap.find(a => a.id === "feature-2")?.url ?? "/public/images/placeholder.webp",
              imageAlt: assetMap.find(a => a.id === "feature-2")?.alt ?? "Professional car service"
            },
            {
              title: "Trade-In Program",
              description: "Get the best value for your current vehicle with our fair and transparent trade-in evaluation",
              imageSrc: assetMap.find(a => a.id === "feature-3")?.url ?? "/public/images/placeholder.webp",
              imageAlt: assetMap.find(a => a.id === "feature-3")?.alt ?? "Car trade in evaluation"
            }
          ]}
        />
      </div>

      <div id="inventory" data-section="inventory">
        <ProductCardOne
          title="Featured Vehicles"
          description="Discover our handpicked selection of premium vehicles, each thoroughly inspected and ready for delivery"
          tag="Inventory"
          tagIcon={Car}
          products={[
            {
              id: "1",
              name: "2024 Sports Coupe Premium",
              price: "$45,999",
              imageSrc: assetMap.find(a => a.id === "product-1")?.url ?? "/public/images/placeholder.webp",
              imageAlt: assetMap.find(a => a.id === "product-1")?.alt ?? "Red luxury sports car"
            },
            {
              id: "2",
              name: "2023 Family SUV Elite",
              price: "$38,500",
              imageSrc: assetMap.find(a => a.id === "product-2")?.url ?? "/public/images/placeholder.webp",
              imageAlt: assetMap.find(a => a.id === "product-2")?.alt ?? "White SUV family vehicle"
            },
            {
              id: "3",
              name: "2024 Executive Sedan",
              price: "$52,750",
              imageSrc: assetMap.find(a => a.id === "product-3")?.url ?? "/public/images/placeholder.webp",
              imageAlt: assetMap.find(a => a.id === "product-3")?.alt ?? "Black luxury sedan"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Financing Options"
          description="Choose the perfect financing plan that fits your budget and lifestyle"
          tag="Financing"
          tagIcon={CreditCard}
          plans={[
            {
              id: "standard",
              badge: "Most Popular",
              badgeIcon: ThumbsUp,
              price: "2.9% APR",
              subtitle: "Perfect for qualified buyers",
              buttons: [
                { text: "Apply Now", href: "contact" },
                { text: "Learn More", href: "about" }
              ],
              features: [
                "Up to 84 months financing",
                "No prepayment penalties",
                "Same day approval available",
                "Competitive interest rates"
              ]
            },
            {
              id: "premium",
              badge: "Best Value",
              badgeIcon: Award,
              price: "0.9% APR",
              subtitle: "For excellent credit customers",
              buttons: [
                { text: "Get Started", href: "contact" },
                { text: "View Terms", href: "about" }
              ],
              features: [
                "Up to 96 months financing",
                "Premium rates for qualified buyers",
                "Extended warranty options",
                "Priority service appointments"
              ]
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          title="Our Track Record"
          description="Numbers that showcase our commitment to excellence and customer satisfaction"
          tag="Statistics"
          tagIcon={TrendingUp}
          metrics={[
            {
              id: "1",
              value: "5000+",
              title: "vehicles sold",
              description: "Happy customers driving their dream cars",
              icon: Car
            },
            {
              id: "2",
              value: "98%",
              title: "satisfaction rate",
              description: "Customer satisfaction in sales and service",
              icon: ThumbsUp
            },
            {
              id: "3",
              value: "20+",
              title: "years experience",
              description: "Trusted automotive expertise and service",
              icon: Award
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Real experiences from satisfied customers who found their perfect vehicle with us"
          tag="Reviews"
          tagIcon={MessageCircle}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Business Owner",
              company: "TechCorp Solutions",
              rating: 5,
              imageSrc: assetMap.find(a => a.id === "testimonial-1")?.url ?? "/public/images/placeholder.webp",
              imageAlt: assetMap.find(a => a.id === "testimonial-1")?.alt ?? "Portrait of Sarah Johnson"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Marketing Director",
              company: "InnovateNow",
              rating: 5,
              imageSrc: assetMap.find(a => a.id === "testimonial-2")?.url ?? "/public/images/placeholder.webp",
              imageAlt: assetMap.find(a => a.id === "testimonial-2")?.alt ?? "Portrait of Michael Chen"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Project Manager",
              company: "GrowthLab",
              rating: 5,
              imageSrc: assetMap.find(a => a.id === "testimonial-3")?.url ?? "/public/images/placeholder.webp",
              imageAlt: assetMap.find(a => a.id === "testimonial-3")?.alt ?? "Portrait of Emily Rodriguez"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Operations Manager",
              company: "StartupXYZ",
              rating: 5,
              imageSrc: assetMap.find(a => a.id === "testimonial-4")?.url ?? "/public/images/placeholder.webp",
              imageAlt: assetMap.find(a => a.id === "testimonial-4")?.alt ?? "Portrait of David Kim"
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofTwo
          title="Trusted Partners"
          description="We work with leading automotive brands and financial institutions to serve you better"
          tag="Partners"
          tagIcon={Handshake}
          logos={[
            assetMap.find(a => a.id === "microsoft-logo")?.url ?? "/public/images/placeholder.webp",
            assetMap.find(a => a.id === "google-logo")?.url ?? "/public/images/placeholder.webp",
            assetMap.find(a => a.id === "apple-logo")?.url ?? "/public/images/placeholder.webp",
            assetMap.find(a => a.id === "amazon-logo")?.url ?? "/public/images/placeholder.webp",
            assetMap.find(a => a.id === "tesla-logo")?.url ?? "/public/images/placeholder.webp"
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Contact"
          title="Ready to Find Your Perfect Car?"
          description="Get updates on new inventory, special offers, and automotive tips delivered directly to your inbox"
          tagIcon={Mail}
          inputPlaceholder="Enter your email"
          buttonText="Get Updates"
          termsText="By subscribing, you agree to receive promotional emails. Unsubscribe anytime."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Inventory",
              items: [
                { label: "New Vehicles", href: "inventory" },
                { label: "Pre-Owned Cars", href: "inventory" },
                { label: "Luxury Collection", href: "inventory" },
                { label: "Special Offers", href: "inventory" }
              ]
            },
            {
              title: "Services",
              items: [
                { label: "Financing", href: "financing" },
                { label: "Service Center", href: "service" },
                { label: "Trade-In", href: "trade-in" },
                { label: "Warranty", href: "warranty" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Team", href: "team" },
                { label: "Careers", href: "careers" },
                { label: "Reviews", href: "testimonials" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "Contact", href: "contact" },
                { label: "FAQ", href: "faq" },
                { label: "Hours", href: "hours" },
                { label: "Location", href: "location" }
              ]
            }
          ]}
          copyrightText="© 2025 Elite Motors. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}