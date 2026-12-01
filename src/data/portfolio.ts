import assetManifest from "./asset-manifest.json";

export interface ArtworkImage {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  categoryId: CategoryId;
  categoryLabel: string;
  projectType: string;
  client?: string;
  description: string;
  images: ArtworkImage[];
  isCarousel?: boolean;
}

export type CategoryId =
  | "real-estate"
  | "interior-design"
  | "brand-identity"
  | "product-advertising";

export interface PortfolioCategory {
  id: CategoryId;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  accentTint: string;
  projects: PortfolioProject[];
}

export const OWNER_PROFILE = {
  name: "SHRUTI RATH",
  displayName: "Shruti Rath",
  role: "Freelance Graphic Designer",
  location: "India",
  tagline: "Designing Ideas Into Visual Stories.",
  heroSummary:
    "I create thoughtful visual experiences, distinctive brand identities, and impactful creative designs that help brands communicate with confidence.",
  proofLine:
    "6+ months of experience · 20+ client collaborations · freelance + agency experience",
  availability: "Available for freelance",
  aboutHeading: "Design with purpose. Create with impact.",
  aboutCopy:
    "I’m Shruti Rath, a freelance graphic designer focused on creating visually compelling and strategically designed communication for brands. My work spans social media creatives, real-estate advertising, interior campaigns, product promotion and brand identities. I combine visual storytelling, attention to detail and contemporary design thinking to create work that is both meaningful and effective.",
  credentials: [
    { label: "Professional Experience", value: "6+ Months" },
    { label: "Client Collaborations", value: "20+ Clients" },
    { label: "Background", value: "Marketing Agency + Freelance" },
    { label: "Education", value: "B.Com · Graphic Design Diploma" },
  ],
  expertiseTags: [
    "Social Media Design",
    "Instagram Carousels",
    "Brand Identity",
    "Logo Design",
    "Real Estate Creatives",
    "Brochures & Flyers",
    "Hoardings & Banners",
    "Product Advertising",
    "Packaging Design",
  ],
  capabilities: [
    {
      title: "Creative Thinking",
      detail: "Translating brand goals into memorable visual angles that hold attention in fast-moving feeds.",
    },
    {
      title: "Visual Storytelling",
      detail: "Structuring multi-slide carousels and campaign sequences with clear narrative pacing.",
    },
    {
      title: "Typography",
      detail: "Balancing expressive display type and crisp hierarchy so key messages read at a glance.",
    },
    {
      title: "Layout Composition",
      detail: "Intentional spacing, focal balance, and clean framing across square, vertical, and print formats.",
    },
    {
      title: "Colour Theory",
      detail: "Curating harmonious, brand-aligned palettes that evoke trust, warmth, luxury, or energy.",
    },
    {
      title: "Brand Consistency",
      detail: "Maintaining cohesive visual identity systems across social posts, logos, and collateral.",
    },
    {
      title: "Advertising Design",
      detail: "High-impact promotional creatives, hoardings, and product ads built for conversion and recall.",
    },
    {
      title: "Social Media Visual Communication",
      detail: "Scroll-stopping Instagram posts and carousels tailored to modern audience behaviour.",
    },
  ],
  tools: [
    {
      id: "photoshop",
      name: "Adobe Photoshop",
      subtitle: "Retouching, Compositing & Ad Visuals",
    },
    {
      id: "illustrator",
      name: "Adobe Illustrator",
      subtitle: "Vector Logos, Brand Systems & Icons",
    },
    {
      id: "canva",
      name: "Canva",
      subtitle: "Rapid Social Campaigns & Templates",
    },
    {
      id: "coreldraw",
      name: "CorelDRAW",
      subtitle: "Print Layouts, Hoardings & Flyers",
    },
    {
      id: "ai-tools",
      name: "AI-Powered Design Tools",
      subtitle: "Concept Exploration & Workflow Speed",
    },
  ],
  contact: {
    email: "shrutikrath@gmail.com",
    emailHref: "mailto:shrutikrath@gmail.com",
    whatsappDisplay: "+91 97255 44612",
    whatsappHref: "https://wa.me/919725544612",
    instagramHandle: "@dreamyvision_10",
    instagramHref: "https://instagram.com/dreamyvision_10",
  },
  portrait: {
    src: assetManifest["personal-portrait"].src,
    width: assetManifest["personal-portrait"].width,
    height: assetManifest["personal-portrait"].height,
    alt: "Shruti Rath, Freelance Graphic Designer",
  },
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: "real-estate",
    number: "01",
    title: "REAL ESTATE",
    subtitle: "Property Marketing & Real Estate Visual Communication",
    description:
      "Structured architectural layouts, property launch creatives, and investment-focused real estate social campaigns designed for immediate clarity and buyer trust.",
    accentTint: "#FFF3EE",
    projects: [
      {
        id: "vasudha-launch",
        title: "Vasudha Homes — Launch Creative",
        categoryId: "real-estate",
        categoryLabel: "Real Estate",
        projectType: "Property Launch Social Post",
        client: "Vasudha Homes · G Green Developers",
        description:
          "Curtain-reveal property launch creative highlighting residential elevation, key amenities, and site location in Surat.",
        images: [
          {
            id: "re-vasudha-launch",
            src: assetManifest["re-vasudha-launch"].src,
            width: assetManifest["re-vasudha-launch"].width,
            height: assetManifest["re-vasudha-launch"].height,
            alt: "Vasudha Homes by G Green Developers property launch creative reading A Better Home For A Better Life",
          },
        ],
      },
      {
        id: "vasudha-properties",
        title: "Vasudha Homes — Property Categories",
        categoryId: "real-estate",
        categoryLabel: "Real Estate",
        projectType: "Informational Property Showcase",
        client: "Vasudha Homes",
        description:
          "Architectural gate visual paired with clean vertical icon columns presenting apartments, villas, commercial space, plots, and land.",
        images: [
          {
            id: "re-vasudha-properties",
            src: assetManifest["re-vasudha-properties"].src,
            width: assetManifest["re-vasudha-properties"].width,
            height: assetManifest["re-vasudha-properties"].height,
            alt: "Vasudha Homes property types promotional post featuring apartments, villas, commercial space, plots, and land",
          },
        ],
      },
      {
        id: "vasudha-investment",
        title: "Vasudha Homes — Investment Campaign",
        categoryId: "real-estate",
        categoryLabel: "Real Estate",
        projectType: "Real Estate Advertising Creative",
        client: "Vasudha Homes · G Green Developers",
        description:
          "Value-driven investment visual metaphor pairing architectural rendering with clear typographic hierarchy.",
        images: [
          {
            id: "re-vasudha-investment",
            src: assetManifest["re-vasudha-investment"].src,
            width: assetManifest["re-vasudha-investment"].width,
            height: assetManifest["re-vasudha-investment"].height,
            alt: "Vasudha Homes investment campaign post reading The Smart Move Today, The Bigger Value Tomorrow",
          },
        ],
      },
    ],
  },
  {
    id: "interior-design",
    number: "02",
    title: "INTERIOR DESIGN",
    subtitle: "Visual Storytelling for Interior Spaces",
    description:
      "Calm, editorial Instagram carousel storytelling designed for interior architecture and residential living spaces, preserving full five-slide narrative arcs.",
    accentTint: "#F7F1EB",
    projects: [
      {
        id: "spacico-carousel-1",
        title: "SPACICO — From Space to Statement",
        categoryId: "interior-design",
        categoryLabel: "Interior Design · Carousel 01",
        projectType: "5-Slide Instagram Carousel",
        client: "SPACICO · Redefine Luxury",
        description:
          "Connected 5-slide visual journey moving from living room elegance through bedroom serenity to a final brand call-to-action.",
        isCarousel: true,
        images: [
          {
            id: "id-c1-01",
            src: assetManifest["id-c1-01"].src,
            width: assetManifest["id-c1-01"].width,
            height: assetManifest["id-c1-01"].height,
            alt: "SPACICO Carousel 1 Slide 1 — From Space to Statement",
            caption: "Slide 01 — From Space to Statement",
          },
          {
            id: "id-c1-02",
            src: assetManifest["id-c1-02"].src,
            width: assetManifest["id-c1-02"].width,
            height: assetManifest["id-c1-02"].height,
            alt: "SPACICO Carousel 1 Slide 2 — A Space to Unwind",
            caption: "Slide 02 — A Space to Unwind",
          },
          {
            id: "id-c1-03",
            src: assetManifest["id-c1-03"].src,
            width: assetManifest["id-c1-03"].width,
            height: assetManifest["id-c1-03"].height,
            alt: "SPACICO Carousel 1 Slide 3 — Living, Redefined",
            caption: "Slide 03 — Living, Redefined",
          },
          {
            id: "id-c1-04",
            src: assetManifest["id-c1-04"].src,
            width: assetManifest["id-c1-04"].width,
            height: assetManifest["id-c1-04"].height,
            alt: "SPACICO Carousel 1 Slide 4 — Comfort After Hours",
            caption: "Slide 04 — Comfort After Hours",
          },
          {
            id: "id-c1-05",
            src: assetManifest["id-c1-05"].src,
            width: assetManifest["id-c1-05"].width,
            height: assetManifest["id-c1-05"].height,
            alt: "SPACICO Carousel 1 Slide 5 — Ready to Redefine Your Space?",
            caption: "Slide 05 — Ready to Redefine Your Space?",
          },
        ],
      },
      {
        id: "spacico-carousel-2",
        title: "SPACICO — Interior Design Checklist",
        categoryId: "interior-design",
        categoryLabel: "Interior Design · Carousel 02",
        projectType: "5-Slide Educational Carousel",
        client: "SPACICO · Redefine Luxury",
        description:
          "Structured 5-slide editorial checklist guiding homeowners through lifestyle mapping, design style, layout planning, and lighting.",
        isCarousel: true,
        images: [
          {
            id: "id-c2-01",
            src: assetManifest["id-c2-01"].src,
            width: assetManifest["id-c2-01"].width,
            height: assetManifest["id-c2-01"].height,
            alt: "SPACICO Carousel 2 Slide 1 — Interior Design Checklist",
            caption: "Slide 01 — Interior Design Checklist",
          },
          {
            id: "id-c2-02",
            src: assetManifest["id-c2-02"].src,
            width: assetManifest["id-c2-02"].width,
            height: assetManifest["id-c2-02"].height,
            alt: "SPACICO Carousel 2 Slide 2 — Start with your lifestyle",
            caption: "Slide 02 — Start with your lifestyle",
          },
          {
            id: "id-c2-03",
            src: assetManifest["id-c2-03"].src,
            width: assetManifest["id-c2-03"].width,
            height: assetManifest["id-c2-03"].height,
            alt: "SPACICO Carousel 2 Slide 3 — Choose your design style",
            caption: "Slide 03 — Choose your design style",
          },
          {
            id: "id-c2-04",
            src: assetManifest["id-c2-04"].src,
            width: assetManifest["id-c2-04"].width,
            height: assetManifest["id-c2-04"].height,
            alt: "SPACICO Carousel 2 Slide 4 — Plan your space wisely",
            caption: "Slide 04 — Plan your space wisely",
          },
          {
            id: "id-c2-05",
            src: assetManifest["id-c2-05"].src,
            width: assetManifest["id-c2-05"].width,
            height: assetManifest["id-c2-05"].height,
            alt: "SPACICO Carousel 2 Slide 5 — Focus on lighting",
            caption: "Slide 05 — Focus on lighting",
          },
        ],
      },
    ],
  },
  {
    id: "brand-identity",
    number: "03",
    title: "BRAND IDENTITY",
    subtitle: "Building Distinctive & Memorable Brand Identities",
    description:
      "Logo applications, brand visual language, and cohesive campaign presentations crafted so each brand expresses a distinct personality.",
    accentTint: "#EFF7F8",
    projects: [
      {
        id: "gj-chowk-brand",
        title: "GJ Chowk — Flavours That Follow You Home",
        categoryId: "brand-identity",
        categoryLabel: "Brand Identity",
        projectType: "Brand Visual System & Social Creatives",
        client: "GJ Chowk",
        description:
          "Bold culinary brand presentation uniting custom character illustration, warm crimson brand palette, and nostalgic Polaroid-style food storytelling.",
        images: [
          {
            id: "bi-gjchowk-1",
            src: assetManifest["bi-gjchowk-1"].src,
            width: assetManifest["bi-gjchowk-1"].width,
            height: assetManifest["bi-gjchowk-1"].height,
            alt: "GJ Chowk brand creative — A Little Taste of Gujarat, Right here in Brampton",
            caption: "Brand Character & Flagship Visual",
          },
          {
            id: "bi-gjchowk-2",
            src: assetManifest["bi-gjchowk-2"].src,
            width: assetManifest["bi-gjchowk-2"].width,
            height: assetManifest["bi-gjchowk-2"].height,
            alt: "GJ Chowk brand creative — Must Try Delights with Polaroid food photography",
            caption: "Menu Showcase & Brand Visual Application",
          },
        ],
      },
      {
        id: "roll-n-roll-brand",
        title: "Roll N Roll Entertainment",
        categoryId: "brand-identity",
        categoryLabel: "Brand Identity",
        projectType: "Brand Logo Application & Celebration Collateral",
        client: "Roll N Roll Entertainment",
        description:
          "Playful, vibrant event-entertainment identity pairing custom hat-and-camera logo mark with celebratory Polaroid collage and wax-seal stationery motifs.",
        images: [
          {
            id: "bi-rnr-1",
            src: assetManifest["bi-rnr-1"].src,
            width: assetManifest["bi-rnr-1"].width,
            height: assetManifest["bi-rnr-1"].height,
            alt: "Roll N Roll Entertainment brand creative — Bring Your Memories to Life!",
            caption: "Event Experience Visual",
          },
          {
            id: "bi-rnr-2",
            src: assetManifest["bi-rnr-2"].src,
            width: assetManifest["bi-rnr-2"].width,
            height: assetManifest["bi-rnr-2"].height,
            alt: "Roll N Roll Entertainment brand creative — Where Every Click Becomes a Memory!",
            caption: "Celebration Editorial Collage",
          },
        ],
      },
    ],
  },
  {
    id: "product-advertising",
    number: "04",
    title: "PRODUCT ADVERTISING",
    subtitle: "Creative Product Promotion & Advertising",
    description:
      "Commercial product visuals, lifestyle compositions, and promotional ad creatives designed to spotlight product craftsmanship and desirability.",
    accentTint: "#F5F1FA",
    projects: [
      {
        id: "grembar-footwear",
        title: "Grembar — Footwear Campaign",
        categoryId: "product-advertising",
        categoryLabel: "Product Advertising",
        projectType: "Commercial Product Series (2 Creatives)",
        client: "Grembar",
        description:
          "Luxury footwear advertising balancing architectural studio plinth compositions with warm editorial lifestyle photography.",
        images: [
          {
            id: "pa-grembar-1",
            src: assetManifest["pa-grembar-1"].src,
            width: assetManifest["pa-grembar-1"].width,
            height: assetManifest["pa-grembar-1"].height,
            alt: "Grembar footwear ad — Crafted for Distinction featuring black Chelsea boots",
            caption: "Studio Product Ad — Crafted for Distinction",
          },
          {
            id: "pa-grembar-2",
            src: assetManifest["pa-grembar-2"].src,
            width: assetManifest["pa-grembar-2"].width,
            height: assetManifest["pa-grembar-2"].height,
            alt: "Grembar footwear lifestyle ad featuring embroidered brown leather loafers",
            caption: "Editorial Lifestyle Visual — Embroidered Loafers",
          },
        ],
      },
      {
        id: "electrolux-bliss",
        title: "Electrolux · Bliss Home Solutions",
        categoryId: "product-advertising",
        categoryLabel: "Product Advertising",
        projectType: "Commercial Appliance Creative",
        client: "Bliss Home Solutions · Electrolux",
        description:
          "High-contrast glacier environment art direction dramatizing cooling performance and sleek stainless appliance design.",
        images: [
          {
            id: "pa-electrolux",
            src: assetManifest["pa-electrolux"].src,
            width: assetManifest["pa-electrolux"].width,
            height: assetManifest["pa-electrolux"].height,
            alt: "Electrolux refrigerator creative for Bliss Home Solutions reading Sleek & Seamless Design",
          },
        ],
      },
      {
        id: "hardware-knob-z013",
        title: "Architectural Hardware — Model Z-013",
        categoryId: "product-advertising",
        categoryLabel: "Product Advertising",
        projectType: "Luxury Hardware Spotlight",
        description:
          "Minimal editorial callout layout highlighting brass-and-crystal door hardware precision against matte architectural joinery.",
        images: [
          {
            id: "pa-knob-z013",
            src: assetManifest["pa-knob-z013"].src,
            width: assetManifest["pa-knob-z013"].width,
            height: assetManifest["pa-knob-z013"].height,
            alt: "Architectural door knob Model No Z-013 creative reading Designed to Perfection",
          },
        ],
      },
      {
        id: "maa-homes-flower",
        title: "Maa Homes & Hardware — Flower Series",
        categoryId: "product-advertising",
        categoryLabel: "Product Advertising",
        projectType: "Bathware Promotional Social Post",
        client: "Maa Homes & Hardware",
        description:
          "Refined product storytelling on textured stone grey pairing script and serif typography with warm brass bath hardware.",
        images: [
          {
            id: "pa-maa-homes",
            src: assetManifest["pa-maa-homes"].src,
            width: assetManifest["pa-maa-homes"].width,
            height: assetManifest["pa-maa-homes"].height,
            alt: "Maa Homes & Hardware product creative — Light Up Your Bathroom, Flower towel rack",
          },
        ],
      },
    ],
  },
];
