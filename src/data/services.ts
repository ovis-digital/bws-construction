export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  whyChooseUs: string[];
  faqs: ServiceFaq[];
  cardImage: string;
  heroImage: string;
}

export const services: Service[] = [
  {
    slug: "architectural-shingle-roofs",
    title: "Architectural Shingle Roofs",
    shortDescription:
      "Durable, stylish architectural shingles with up to a 50-year limited lifetime warranty.",
    fullDescription:
      "Architectural shingles offer a perfect balance of beauty, durability, and value for North Idaho homeowners. At BW's Construction, we specialize in tear-off and installation of premium architectural shingle roofing systems. With multiple color and style options available, we help you choose the right look for your home while ensuring maximum protection from the elements. Most projects are completed in just 2-3 days from tear-off to final inspection.",
    features: [
      "Multiple color and style options",
      "Up to 50-year limited lifetime warranty",
      "Complete tear-off and installation",
      "Proper underlayment and flashing",
      "Ridge vent and ventilation solutions",
      "Typical 2-3 day project timeline",
    ],
    whyChooseUs: [
      "PABCO Preferred Contractor",
      "Experienced, detail-oriented crews",
      "Premium materials and proper installation",
      "Free roof inspections and estimates",
      "Home Advisor Top Rated",
    ],
    faqs: [
      {
        question: "How long does a shingle roof installation take?",
        answer:
          "Most residential shingle roof projects — including tear-off and installation — are completed in 2-3 days, depending on the size and complexity of your roof.",
      },
      {
        question: "What warranty comes with architectural shingles?",
        answer:
          "Warranty coverage depends on the product selected, but many architectural shingle options come with up to a 50-year limited lifetime warranty for long-lasting peace of mind.",
      },
    ],
    cardImage: "/assets/images/services/architectural-shingle-roofs.jpg",
    heroImage: "/assets/images/hero/hero-home.jpg",
  },
  {
    slug: "metal-roofs",
    title: "Metal Roofs",
    shortDescription:
      "Long-lasting, highly durable metal roofing with exposed fastener or standing seam options.",
    fullDescription:
      "Metal roofing is one of the most durable and long-lasting roofing solutions available. BW's Construction offers both exposed fastener systems and hidden fastener standing seam designs to fit your style and budget. While the upfront cost is generally higher than shingles, metal roofs pay for themselves over time with superior longevity, energy efficiency, and minimal maintenance. Ideal for the North Idaho climate, metal roofs handle heavy snow loads and resist wind, hail, and fire.",
    features: [
      "Exposed fastener and standing seam options",
      "Exceptional durability and longevity",
      "Energy efficient — reflects heat in summer",
      "Handles heavy snow loads",
      "Fire, wind, and hail resistant",
      "Low maintenance over the lifetime of the roof",
    ],
    whyChooseUs: [
      "Expert installation for both panel types",
      "Climate-appropriate material selection",
      "Clean, professional crews",
      "Free consultations and estimates",
      "Satisfaction guaranteed",
    ],
    faqs: [
      {
        question: "How long does a metal roof last?",
        answer:
          "A properly installed metal roof can last 40-70 years or more, far exceeding the lifespan of traditional asphalt shingles. The exact lifespan depends on the material and maintenance.",
      },
      {
        question: "Is a metal roof noisy during rain?",
        answer:
          "No. With proper underlayment and insulation — which we always install — a metal roof is no louder than any other roofing material during rain or hail.",
      },
    ],
    cardImage: "/assets/images/services/metal-roofs.jpg",
    heroImage: "/assets/images/hero/hero-home.jpg",
  },
  {
    slug: "roof-inspection-and-consultation",
    title: "Roof Inspection & Consultation",
    shortDescription:
      "Free professional roof inspections to identify leaks, damage, and potential issues before they get worse.",
    fullDescription:
      "Catching roof problems early can save you thousands in repairs. BW's Construction offers free, no-obligation roof inspections for homeowners across North Idaho. Our experienced team will assess your roof for leaks, missing or damaged shingles, flashing issues, ventilation problems, and signs of wear. After the inspection, we provide a clear, honest assessment of your roof's condition along with recommendations — no pressure, no hidden fees.",
    features: [
      "Comprehensive visual inspection",
      "Leak detection and assessment",
      "Shingle and flashing condition evaluation",
      "Ventilation and attic assessment",
      "Written report with recommendations",
      "Completely free — no obligation",
    ],
    whyChooseUs: [
      "Honest, no-pressure assessments",
      "Years of roofing expertise",
      "Fast scheduling and response",
      "Detailed written reports",
      "Free inspections — always",
    ],
    faqs: [
      {
        question: "How do I know if my roof needs an inspection?",
        answer:
          "Common warning signs include known leaks, discolored shingles, missing shingles or metal panels, bubbling in ceiling or wall sheetrock, and visible discoloring on interior surfaces. If you notice any of these, schedule a free inspection right away.",
      },
      {
        question: "How much does a roof inspection cost?",
        answer:
          "Nothing — all of our roof inspections and consultations are completely free with no obligation. We believe in honest assessments and earning your trust.",
      },
    ],
    cardImage: "/assets/images/services/roof-inspection.jpg",
    heroImage: "/assets/images/hero/hero-home.jpg",
  },
  {
    slug: "roof-repair",
    title: "Roof Repair",
    shortDescription:
      "Fast, reliable roof repairs for leaks, storm damage, and general wear and tear.",
    fullDescription:
      "When your roof is damaged, you need a contractor you can trust to respond quickly and fix it right. BW's Construction provides professional roof repair services for homes and businesses across North Idaho. Whether it's a small leak, storm damage, missing shingles, or flashing failures, our crew diagnoses the problem accurately and completes repairs efficiently. We work with all roofing materials including asphalt shingles, metal panels, and more.",
    features: [
      "Emergency and routine repairs",
      "Leak detection and patching",
      "Storm and wind damage repair",
      "Shingle and metal panel replacement",
      "Flashing and sealant repairs",
      "Gutter and fascia repair",
    ],
    whyChooseUs: [
      "Fast response times",
      "Accurate problem diagnosis",
      "Quality materials and workmanship",
      "Fair, transparent pricing",
      "Free estimates on all repairs",
    ],
    faqs: [
      {
        question: "How quickly can you respond to a roof repair?",
        answer:
          "We prioritize urgent repairs and aim to schedule an inspection and assessment as quickly as possible. For active leaks or storm damage, contact us right away and we'll work to get to you fast.",
      },
      {
        question: "Do you repair all types of roofs?",
        answer:
          "Yes — we repair asphalt shingle roofs, metal roofs, and other common residential and commercial roofing systems.",
      },
    ],
    cardImage: "/assets/images/services/roof-repair.jpg",
    heroImage: "/assets/images/hero/hero-home.jpg",
  },
  {
    slug: "custom-decks-and-patios",
    title: "Custom Decks & Patios",
    shortDescription:
      "Beautiful, custom-designed decks and patios built to your exact vision and specifications.",
    fullDescription:
      "A well-built deck or patio extends your living space and adds value to your home. BW's Construction designs and builds custom decks and patios tailored to your vision, lifestyle, and property. Whether you're looking for a brand-new deck, a patio addition, or a renovation of an existing outdoor space, our experienced team handles every detail from design through completion. We use quality materials built to withstand North Idaho's seasons.",
    features: [
      "Custom design to match your vision",
      "New construction and renovations",
      "Composite and natural wood options",
      "Railing and stair systems",
      "Proper footings and structural framing",
      "Built to handle North Idaho weather",
    ],
    whyChooseUs: [
      "Custom designs tailored to your property",
      "Quality materials and construction",
      "Experienced, detail-oriented builders",
      "On-time project completion",
      "Free estimates",
    ],
    faqs: [
      {
        question: "How long does it take to build a deck?",
        answer:
          "Most deck projects take 1-3 weeks depending on size, design complexity, and material availability. We'll provide a detailed timeline with your estimate.",
      },
      {
        question: "Do you build with composite or wood?",
        answer:
          "We work with both composite and natural wood decking materials. We'll help you choose the best option based on your budget, aesthetic preferences, and maintenance expectations.",
      },
    ],
    cardImage: "/assets/images/services/custom-decks.jpg",
    heroImage: "/assets/images/hero/hero-home.jpg",
  },
  {
    slug: "shops-and-garages",
    title: "Shops & Garages",
    shortDescription:
      "Custom-built shops, garages, and outbuildings from small storage structures to large commercial builds.",
    fullDescription:
      "Need extra space for equipment, vehicles, or a workshop? BW's Construction builds custom shops and garages of all sizes across North Idaho. From small storage buildings and residential garages to large agricultural and commercial structures, we handle the full build from foundation to finish. Our team works with you to design a structure that meets your functional needs and budget, built to last in the North Idaho climate.",
    features: [
      "Small to large-scale structures",
      "Residential, agricultural, and commercial",
      "Custom sizing and layout options",
      "Concrete, framing, and finishing",
      "Metal and traditional construction methods",
      "Flexible design to meet your needs",
    ],
    whyChooseUs: [
      "Experience with all structure sizes",
      "Full-service from design to completion",
      "Built to handle North Idaho conditions",
      "Transparent pricing and timelines",
      "Free consultations and estimates",
    ],
    faqs: [
      {
        question: "What sizes of shops do you build?",
        answer:
          "We build everything from small single-car garages and storage sheds to large multi-bay shops and commercial buildings. Tell us what you need and we'll design a solution.",
      },
      {
        question: "Do you handle the concrete and foundation work?",
        answer:
          "Yes — we manage the complete build including site preparation, foundation and concrete work, framing, roofing, siding, and finishing.",
      },
    ],
    cardImage: "/assets/images/services/shops-garages.jpg",
    heroImage: "/assets/images/hero/hero-home.jpg",
  },
  {
    slug: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    shortDescription:
      "Transform your kitchen with professional remodeling services from layout to finishing touches.",
    fullDescription:
      "The kitchen is the heart of your home, and a well-planned remodel can transform both its function and feel. BW's Construction provides full-service kitchen remodeling for North Idaho homeowners. From updating countertops, cabinets, and flooring to complete layout changes and additions, our team handles every aspect of the project. We work closely with you to bring your vision to life while staying on schedule and within budget.",
    features: [
      "Full kitchen renovations",
      "Cabinet installation and replacement",
      "Countertop upgrades",
      "Flooring installation",
      "Plumbing and electrical coordination",
      "Layout changes and space optimization",
    ],
    whyChooseUs: [
      "Complete project management",
      "Quality materials and craftsmanship",
      "Clear communication throughout",
      "On-time, on-budget delivery",
      "Free estimates and consultations",
    ],
    faqs: [
      {
        question: "How long does a kitchen remodel take?",
        answer:
          "Timelines vary depending on scope. A minor kitchen update may take 2-3 weeks, while a full renovation with layout changes can take 6-10 weeks. We'll provide a detailed timeline before starting.",
      },
      {
        question: "Do you handle plumbing and electrical work?",
        answer:
          "We coordinate all trades needed for your remodel including plumbing, electrical, and any specialty work to ensure a seamless project from start to finish.",
      },
    ],
    cardImage: "/assets/images/services/kitchen-remodeling.jpg",
    heroImage: "/assets/images/hero/hero-home.jpg",
  },
  {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    shortDescription:
      "Upgrade your bathroom with expert remodeling from showers and tubs to complete renovations.",
    fullDescription:
      "Whether you need a simple shower update or a complete bathroom overhaul, BW's Construction delivers quality bathroom remodeling services across North Idaho. We handle everything from tile work and fixture installation to vanities, flooring, and full layout redesigns. Our attention to detail ensures a finished bathroom that looks great, functions perfectly, and stands up to daily use for years to come.",
    features: [
      "Shower and tub remodels",
      "Tile installation and waterproofing",
      "Vanity and fixture upgrades",
      "Flooring replacement",
      "Plumbing and electrical coordination",
      "ADA-accessible modifications available",
    ],
    whyChooseUs: [
      "Meticulous attention to detail",
      "Proper waterproofing and installation",
      "Clean, respectful crews",
      "On-time project completion",
      "Free estimates",
    ],
    faqs: [
      {
        question: "How long does a bathroom remodel take?",
        answer:
          "A standard bathroom remodel typically takes 2-4 weeks. More complex renovations involving layout changes or structural work may take longer. We'll give you a clear timeline upfront.",
      },
      {
        question: "Can you work with my existing plumbing layout?",
        answer:
          "Yes — we can work within your existing layout or reconfigure plumbing and fixtures if a layout change better suits your needs.",
      },
    ],
    cardImage: "/assets/images/services/bathroom-remodeling.jpg",
    heroImage: "/assets/images/hero/hero-home.jpg",
  },
  {
    slug: "siding",
    title: "Siding",
    shortDescription:
      "Professional siding installation and repair to protect and beautify your home's exterior.",
    fullDescription:
      "Quality siding protects your home from the elements while defining its curb appeal. BW's Construction provides professional siding installation and repair services for homes across North Idaho. We work with a variety of siding materials including vinyl, fiber cement, metal, and wood to match your home's style and your budget. Our experienced crew ensures clean, precise installation for a finished look that lasts.",
    features: [
      "New siding installation",
      "Siding repair and replacement",
      "Vinyl, fiber cement, metal, and wood options",
      "Proper housewrap and moisture barrier",
      "Trim and soffit work",
      "Color and style consultation",
    ],
    whyChooseUs: [
      "Experience with all siding types",
      "Proper moisture protection",
      "Clean, detailed installation",
      "Competitive pricing",
      "Free estimates",
    ],
    faqs: [
      {
        question: "What type of siding is best for North Idaho?",
        answer:
          "It depends on your priorities. Fiber cement and metal siding offer excellent durability in our climate, while vinyl provides a budget-friendly option with good performance. We'll help you choose the right material for your home.",
      },
      {
        question: "Can you replace just a section of damaged siding?",
        answer:
          "Yes — we handle both full siding replacement and partial repairs. If only a section is damaged, we can often match and replace just that area.",
      },
    ],
    cardImage: "/assets/images/services/siding.jpg",
    heroImage: "/assets/images/hero/hero-home.jpg",
  },
  {
    slug: "general-construction",
    title: "General Construction",
    shortDescription:
      "Versatile construction services for residential and commercial projects of all sizes.",
    fullDescription:
      "Beyond roofing and remodeling, BW's Construction handles a wide range of residential and commercial construction projects across North Idaho. From structural framing and additions to finish carpentry and repairs, our versatile crew brings the same level of quality and professionalism to every job. If you have a construction project in mind, give us a call — chances are we can help.",
    features: [
      "Home additions and extensions",
      "Structural framing and carpentry",
      "Interior and exterior repairs",
      "Commercial construction projects",
      "Finish carpentry and trim work",
      "Custom projects and builds",
    ],
    whyChooseUs: [
      "Versatile, experienced crew",
      "Quality workmanship on every project",
      "Honest, transparent communication",
      "Competitive rates",
      "Free estimates and consultations",
    ],
    faqs: [
      {
        question: "What types of construction projects do you take on?",
        answer:
          "We handle a wide range of projects including home additions, structural work, finish carpentry, commercial builds, and custom projects. If you're not sure whether we can help, just give us a call.",
      },
      {
        question: "Do you work on commercial projects?",
        answer:
          "Yes — we serve both residential and commercial clients across North Idaho. Contact us to discuss your project.",
      },
    ],
    cardImage: "/assets/images/services/general-construction.jpg",
    heroImage: "/assets/images/hero/hero-home.jpg",
  },
];
