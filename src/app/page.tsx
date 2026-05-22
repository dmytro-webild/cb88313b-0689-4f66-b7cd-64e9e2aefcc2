"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="medium"
        sizing="medium"
        background="blurBottom"
        cardStyle="layered-gradient"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "products",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Sparkles Pub"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "sparkles-gradient",
      }}
      title="Sparkles Pub & Restaurant"
      description="Experience exquisite dining, handcrafted drinks, and a serene atmosphere perfect for every occasion."
      kpis={[
        {
          value: "100+",
          label: "Daily Visitors",
        },
        {
          value: "50+",
          label: "Gourmet Dishes",
        },
        {
          value: "4.8",
          label: "Avg Rating",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Book a Table",
          href: "#contact",
        },
        {
          text: "View Menu",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/thanksgiving-dinner-assortment-table_23-2149055454.jpg"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/table-etiquette-elements-view_23-2148914918.jpg",
          alt: "Happy regular guest",
        },
        {
          src: "http://img.b2bpic.net/free-photo/top-view-thanksgiving-plate-with-cutlery-copy-space_23-2148638931.jpg",
          alt: "Satisfied customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/table-assortment-safari-party-high-angle_23-2149707867.jpg",
          alt: "Happy dining guest",
        },
        {
          src: "http://img.b2bpic.net/free-photo/flat-lay-assortment-beautiful-tableware-table_23-2148835137.jpg",
          alt: "Group of friends dining",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-smiling-beautiful-adult-businesswoman_1262-1760.jpg",
          alt: "Professional business client",
        },
      ]}
      avatarText="Join 500+ happy diners"
      marqueeItems={[
        {
          type: "text",
          text: "Locally Sourced Ingredients",
        },
        {
          type: "text",
          text: "Award-Winning Cuisine",
        },
        {
          type: "text",
          text: "Cozy Poolside Bar",
        },
        {
          type: "text",
          text: "Family Friendly Atmosphere",
        },
        {
          type: "text",
          text: "Premium Event Hosting",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Where Flavor Meets Serenity"
      description={[
        "Located at the heart of the community, Sparkles Pub & Restaurant offers a unique blend of local tradition and continental elegance.",
        "Whether you're here for a quick lunch, a festive evening dinner, or a relaxing weekend by the pool, we promise quality service and tasty moments.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Exquisite Culinary Art",
          descriptions: [
            "Expert chefs crafting mouth-watering local and continental cuisine.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/hand-reaching-fresh-tacos-wooden-board-candlelight_1308-189504.jpg",
        },
        {
          id: "f2",
          title: "Warm & Welcoming Atmosphere",
          descriptions: [
            "A serene ambiance perfectly suited for family dinners, dates, and casual meetups.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-women-with-delicious-food_23-2149250117.jpg",
        },
        {
          id: "f3",
          title: "Poolside Relaxation",
          descriptions: [
            "Unwind by our tranquil poolside with refreshing drinks after a long day.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/lovely-young-couple-spend-time-together-home-near-pool-while-chatting-enjoying-tea_158595-6626.jpg",
        },
      ]}
      title="Unforgettable Experiences"
      description="We offer more than just food; we provide an environment designed for your comfort and enjoyment."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Specialty",
          name: "Signature Grilled Steak",
          price: "$28",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/lamb-bone-covered-with-dough-finely-cooked_114579-2429.jpg",
        },
        {
          id: "p2",
          brand: "Bar",
          name: "Sparkles Sunset Cocktail",
          price: "$12",
          rating: 5,
          reviewCount: "85",
          imageSrc: "http://img.b2bpic.net/free-photo/alcoholic-cocktail-with-mint-originally-voodoo-earthen-glass-bar-table_627829-6480.jpg",
        },
        {
          id: "p3",
          brand: "Local",
          name: "Traditional Jollof Medley",
          price: "$15",
          rating: 4,
          reviewCount: "200",
          imageSrc: "http://img.b2bpic.net/free-photo/mixed-grilled-vegetable-salad-with-herbs-olive-oil-wooden-plate-with-vintage-telephone-around_114579-1529.jpg",
        },
        {
          id: "p4",
          brand: "Healthy",
          name: "Garden Fresh Salad",
          price: "$10",
          rating: 4,
          reviewCount: "45",
          imageSrc: "http://img.b2bpic.net/free-photo/wooden-bowl-with-salad_1220-193.jpg",
        },
        {
          id: "p5",
          brand: "Seafood",
          name: "Grilled Lemon Herb Fish",
          price: "$22",
          rating: 5,
          reviewCount: "90",
          imageSrc: "http://img.b2bpic.net/free-photo/creamy-seafood-soup-with-mussels-shrimp-small-octopus_140725-1326.jpg",
        },
        {
          id: "p6",
          brand: "Dessert",
          name: "Velvet Chocolate Tart",
          price: "$9",
          rating: 5,
          reviewCount: "60",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-creamy-cake-with-chocolate-raisins-light-dark-background-sugar-cookie-biscuits-dessert-sweet_140725-141743.jpg",
        },
      ]}
      title="Chef's Specials"
      description="Indulge in our curated selection of signature dishes and handcrafted beverages."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Fidelis Kukia",
          role: "Visitor",
          company: "Regular Guest",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-handsome-man-sitting-cafe-table_1262-975.jpg",
        },
        {
          id: "t2",
          name: "Robert Acolatse",
          role: "Foodie",
          company: "Local Expert",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-beautiful-african-woman-headphones-smiling-sitting-cafe_176420-12426.jpg",
        },
        {
          id: "t3",
          name: "Rahaman Tuurosung Issahaku",
          role: "Patron",
          company: "Regular Guest",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe_273609-12661.jpg",
        },
        {
          id: "t4",
          name: "Nathanel Wumpini",
          role: "Diner",
          company: "Food Critic",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/people-technology-close-up-shot-happy-face-attractive-bearded-man-sitting-front-laptop-screen-smiling-joyfully-while-messaging-friends-online-via-social-networks_273609-6655.jpg",
        },
        {
          id: "t5",
          name: "Paul Armstell",
          role: "Guest",
          company: "Frequent Visitor",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-smiling_93675-133804.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "500+",
          label: "Happy Clients",
        },
        {
          value: "4.9/5",
          label: "Service Quality",
        },
        {
          value: "15+",
          label: "Years Served",
        },
      ]}
      title="Guest Reflections"
      description="Hear what our wonderful guests have to say about their experiences at Sparkles."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Sparkles by Numbers"
      tag="Our Impact"
      metrics={[
        {
          id: "m1",
          value: "50+",
          description: "Distinct Gourmet Recipes",
        },
        {
          id: "m2",
          value: "3",
          description: "Unique Dining Spaces",
        },
        {
          id: "m3",
          value: "24/7",
          description: "Hospitality Excellence",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do I need to make a reservation?",
          content: "For large groups and weekends, we highly recommend booking in advance.",
        },
        {
          id: "q2",
          title: "Do you offer takeout?",
          content: "Yes, all our dishes are available for convenient takeout.",
        },
        {
          id: "q3",
          title: "Is the pool area accessible?",
          content: "The pool is open to all our guests during regular business hours.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/couple-ordering-food-restaurant_23-2149269232.jpg"
      title="Frequently Asked Questions"
      description="Have questions about our services or need to book a table? Here's what you need to know."
      faqsAnimation="blur-reveal"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Book Now"
      title="Visit Us Today"
      description="Ready to experience the perfect dining atmosphere? Contact us or drop by."
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-business-owner-standing-outdoors_23-2149434497.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#products",
            },
            {
              label: "Reservations",
              href: "#contact",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Sparkles Pub"
      copyrightText="© 2025 Sparkles Pub & Restaurant. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
