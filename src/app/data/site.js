// Single source of truth for business details, navigation, services and stats.
// Edit values here and every page/section that uses them updates together.

import logo from "#/logo.webp";
import interiorDesignImage from "#/interior-design.webp";
import civilWorkImage from "#/civil-work.webp";
import tilingFlooringImage from "#/tiling-flooring.webp";
import electricalWorkImage from "#/electrical-work.webp";
import fabricationWorkImage from "#/fabrication-work.webp";
import paintingWorkImage from "#/painting-work.webp";
import popWorkImage from "#/pop-work.webp";
import carpenterWorkImage from "#/carpenter-work.webp";
import modularKitchenImage from "#/modular-kitchen.webp";
import turnkeyContractorImage from "#/turnkey-contractor.webp";

export const business = {
  name: "MJ Interior",
  logo,
  founder: "Kuwar Chand Sharma",
  foundedYear: 2007,
  phone: "+918097775115",
  phoneDisplay: "(+91) 809-777-5115",
  email: "mjinteriors2007@gmail.com",
  address:
    "Plot No.32, Ground Floor, Near Dhanwantari Clinic, Sector - 5, Koparkhairne, Navi Mumbai - 400709.",
  siteUrl: "https://www.mjinterior.co.in",
  description:
    "MJ Interior is a company of creative interior designers who have the ability to see the world through an aesthetic filter and transitioning the domain into the versions of their perspective, filled with captivating sights.",
  footerDescription:
    "Established in 2007, MJ Interior has firmly established itself as a leading and esteemed provider of interior renovation services, specializing in all types of interior decoration work in Ghansoli, Navi Mumbai and more.",
};

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  business.address,
)}`;

// Search engine and link preview metadata
export const seo = {
  keywords: [
    "interior design",
    "interior designer Navi Mumbai",
    "interior renovation",
    "modular kitchen",
    "POP work",
    "turnkey contractor",
    "Koparkhairne",
    "Ghansoli",
    "home decor",
  ],
  ogImage: {
    url: "/assets/og-image.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "MJ Interior interior design",
  },
};

// Credited in the footer and page metadata
export const developer = {
  name: "Mukesh Sharma",
  url: "https://mukesh-sharma.vercel.app",
};

// Homepage counters. Update these as the business grows.
export const stats = [
  {
    value: new Date().getFullYear() - business.foundedYear,
    suffix: "+",
    label: "Years",
  },
  { value: 100, suffix: "+", label: "Projects" },
  { value: 30, suffix: "+", label: "Reviews" },
];

export const routes = [
  { path: "/", label: "Home" },
  { path: "/services", label: "Services" },
  { path: "/projects", label: "Projects" },
  { path: "/gallery", label: "Gallery" },
  { path: "/about-us", label: "About Us" },
  { path: "/contact-us", label: "Contact Us" },
];

export const socialLinks = [
  {
    className: "bi bi-whatsapp",
    // wa.me needs the number without the leading "+"
    href: `https://wa.me/${business.phone.replace("+", "")}`,
    label: "WhatsApp",
  },
  {
    className: "bi bi-instagram",
    href: "https://www.instagram.com/_mjinteriors",
    label: "Instagram",
  },
  {
    className: "bi bi-facebook",
    href: "https://www.facebook.com/profile.php?id=61556937652865",
    label: "Facebook",
  },
  {
    className: "bi bi-threads",
    href: "https://www.threads.net/@_mjinteriors",
    label: "Threads",
  },
];

// Phone, email and address on /contact-us, as real links so they work without
// JavaScript
export const contactLinks = [
  {
    icon: "bi bi-telephone-fill",
    href: `tel:${business.phone}`,
    text: business.phoneDisplay,
  },
  {
    icon: "bi bi-envelope-fill",
    href: `mailto:${business.email}`,
    text: business.email,
  },
  {
    icon: "bi bi-geo-alt-fill",
    href: mapsUrl,
    text: business.address,
    external: true,
  },
];

// Every service shown on the site: header menu, home page index, services
// page, footer and the contact form's "service needed" list.
// `slug` is the anchor on /services (e.g. /services#modular-kitchen),
// `icon` is a Bootstrap Icons class and `includes` is the checklist on the
// services page.
export const services = [
  {
    slug: "interior-designing",
    name: "Interior Designing",
    icon: "bi-palette2",
    image: interiorDesignImage,
    description:
      "Transform your space with our expert interior designing services. From concept to completion, we'll bring your vision to life.",
    includes: [
      "Space planning & layouts",
      "Material, colour & finish selection",
      "Furniture & lighting design",
      "Homes, offices & shops",
    ],
  },
  {
    slug: "civil-work",
    name: "Civil Work",
    icon: "bi-bricks",
    image: civilWorkImage,
    description:
      "From building foundations to structural frameworks, we ensure that every project is completed to the highest standards.",
    includes: [
      "Masonry & wall alterations",
      "Plastering & waterproofing",
      "Bathroom & kitchen renovation",
      "Structural repairs",
    ],
  },
  {
    slug: "tiling-flooring",
    name: "Tiling & Flooring",
    icon: "bi-grid-3x3",
    image: tilingFlooringImage,
    description:
      "Enhance your space with our tiling and flooring solutions. Our experts will help you choose and install the perfect materials.",
    includes: [
      "Floor & wall tiling",
      "Vitrified, marble & granite",
      "Wooden & laminate flooring",
      "Bathroom & kitchen dado",
    ],
  },
  {
    slug: "electrical-work",
    name: "Electrical Work",
    icon: "bi-lightning-charge",
    image: electricalWorkImage,
    description:
      "Ensure the safety and functionality of your electrical systems with our professional services.",
    includes: [
      "Concealed wiring & rewiring",
      "Distribution boards & MCBs",
      "Lighting, fan & power points",
      "Earthing & safety checks",
    ],
  },
  {
    slug: "fabrication-work",
    name: "Fabrication Work",
    icon: "bi-nut",
    image: fabricationWorkImage,
    description:
      "Get custom metal parts or structural components with our fabrication work services, delivered on time and within budget.",
    includes: [
      "MS & SS grills and railings",
      "Gates & safety doors",
      "Window & balcony grills",
      "Structural frames & sheds",
    ],
  },
  {
    slug: "painting-work",
    name: "Painting Work",
    icon: "bi-paint-bucket",
    image: paintingWorkImage,
    description:
      "Refresh your walls or give your exterior a makeover with our professional painting services.",
    includes: [
      "Interior & exterior painting",
      "Texture & designer finishes",
      "Putty & surface preparation",
      "Wood polish & enamel",
    ],
  },
  {
    slug: "pop-work",
    name: "POP Work",
    icon: "bi-lamp",
    image: popWorkImage,
    description:
      "Achieve stunning architectural details with our POP (Plaster of Paris) work services.",
    includes: [
      "POP & gypsum false ceilings",
      "Cornices & decorative mouldings",
      "Cove & profile lighting",
      "Wall punning & finishing",
    ],
  },
  {
    slug: "carpenter-work",
    name: "Carpenter Work",
    icon: "bi-hammer",
    image: carpenterWorkImage,
    description:
      "From furniture making to cabinetry, our skilled carpenters will bring your woodworking projects to life.",
    includes: [
      "Wardrobes & storage",
      "TV units & shelving",
      "Beds, tables & custom furniture",
      "Doors, frames & panelling",
    ],
  },
  {
    slug: "modular-kitchen",
    name: "Modular Kitchen",
    icon: "bi-cup-hot",
    image: modularKitchenImage,
    description:
      "Experience the convenience and functionality of a modular kitchen tailored to suit your lifestyle.",
    includes: [
      "L, U, parallel & island layouts",
      "Soft-close hardware & fittings",
      "Laminate, acrylic & PU finishes",
      "Countertops & appliance fitting",
    ],
  },
  {
    slug: "turnkey-contractor",
    name: "Turnkey Contractor",
    icon: "bi-key",
    image: turnkeyContractorImage,
    description:
      "Sit back and relax while we manage every aspect of your project as your turnkey contractor.",
    includes: [
      "One point of contact",
      "Design, execution & supervision",
      "All trades coordinated",
      "Ready-to-move-in handover",
    ],
  },
];
