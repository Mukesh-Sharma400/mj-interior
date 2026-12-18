// Page copy: titles, search descriptions, headings and body text, by page.
// Business details, navigation, services and stats live in site.js.

import aboutUsImage from "#/about-us.webp";
import founderImage from "#/kuwar-chand-sharma.webp";
import { photos } from "./gallery";
import { business } from "./site";

const servicesDescription =
  "Dive into the realm of excellence with our tailored services, meticulously crafted for every space and vision. Discover the unparalleled quality of our offerings.";

const recentProjectsDescription =
  "Explore a collection of our recent projects, each telling a unique story of creativity and craftsmanship. Immerse yourself in our visual showcase of innovation.";

export const homePage = {
  hero: {
    eyebrow: "Design & turnkey projects · Navi Mumbai",
    // The part in `headingAccent` is shown in gold italics
    heading: "Transforming dreams into",
    headingAccent: "real paradise",
    description:
      "From imagination to blueprint: where your vision takes shape. Welcome to MJ Interior, where we bring dreams to life with sophisticated style and meticulous design.",
  },
  about: {
    smallHeading: "About Us",
    heading: "The Combination of Modern & Simplicity",
    description: business.description,
    photo: { image: aboutUsImage, alt: "Interior designed by MJ Interior" },
    founderPhoto: { image: founderImage, alt: business.founder },
    founderRole: "Founder",
    highlights: [
      `Creating interiors since ${business.foundedYear}`,
      "Design and execution by one team",
      "Homes, offices and commercial spaces",
      "Visit our office in Koparkhairne",
    ],
  },
  services: {
    smallHeading: "Services",
    heading: "Ten crafts, one trusted team",
    description: servicesDescription,
  },
  // Steps of a typical project; `services` are names from site.js
  process: {
    smallHeading: "How We Work",
    heading: "From first sketch to final handover",
    description:
      "As design and turnkey contractors we bring every trade under one roof, so your project moves smoothly from one stage to the next.",
    steps: [
      {
        title: "Consultation",
        text: "We visit your space, understand how you live or work, and talk through your budget and timeline.",
        services: ["Interior Designing"],
      },
      {
        title: "Design & estimate",
        text: "Layouts, materials and finishes are finalised, with a clear, itemised quote before work begins.",
        services: ["Interior Designing", "Modular Kitchen"],
      },
      {
        title: "Build & craft",
        text: "Our teams handle the groundwork, services, ceilings and woodwork in the right order.",
        services: [
          "Civil Work",
          "Electrical Work",
          "Tiling & Flooring",
          "POP Work",
          "Carpenter Work",
          "Fabrication Work",
        ],
      },
      {
        title: "Finish & handover",
        text: "Painting, final fittings and a clean-up, then a walkthrough before we hand over the keys.",
        services: ["Painting Work", "Turnkey Contractor"],
      },
    ],
  },
  gallery: {
    smallHeading: "Gallery",
    heading: "Take a Look at Our Recent Projects",
    description: recentProjectsDescription,
  },
  testimonials: {
    smallHeading: "Testimonials",
    heading: "What Our Clients Say About Us",
    description:
      "Explore firsthand the commendations of our craftsmanship. Tailoring services for every space and vision, our clients share their experiences of excellence.",
  },
};

export const servicesPage = {
  title: "Services",
  metaDescription:
    "Interior designing, civil work, tiling & flooring, electrical, fabrication, painting, POP, carpentry, modular kitchens and turnkey contracting in Navi Mumbai.",
  heading: "Our Services",
  description:
    "Ten specialist services that cover an interior project from start to finish. Choose one, or let us handle everything as your turnkey contractor.",
};

export const projectsPage = {
  title: "Projects",
  metaDescription:
    "Residential and commercial interior projects completed by MJ Interior across Mumbai and Navi Mumbai.",
  heading: "Projects",
  description: recentProjectsDescription,
};

export const galleryPage = {
  title: "Gallery",
  metaDescription:
    "Photos of living rooms, bedrooms, kitchens, bathrooms and offices designed and built by MJ Interior.",
  heading: "Gallery",
  description: recentProjectsDescription,
};

export const aboutUsPage = {
  title: "About Us",
  metaDescription: `Meet ${business.founder} and the MJ Interior team, creating interiors in Navi Mumbai since ${business.foundedYear}.`,
  heading: "About Us",
  founder: {
    heading: business.founder,
    description: `Meet the visionary behind MJ Interior, ${business.founder}. With a steadfast commitment to excellence, he has not only shaped the company but also laid the very foundation upon which endeavors rest. His keen eye for detail, coupled with a passion for perfection, has permeated every aspect of work, ensuring that each project undertaken by MJ Interior reflects the highest standards of quality and craftsmanship.`,
    photo: { image: founderImage, alt: business.founder },
  },
  story: {
    smallHeading: "Our Story",
    heading: "How We Started",
    description: `MJ Interior has been redefining interior design since its establishment in ${business.foundedYear}. MJ Interior's journey is a testament to passion and creativity. From humble beginnings, we've redefined interior design, turning dreams into reality.`,
    photo: photos.livingRoom,
  },
  mission: {
    smallHeading: "What We Want To Achieve",
    heading: "Our Mission",
    description:
      "At MJ Interior, our mission is clear: to transform spaces and enrich lives. With creativity as our compass and innovation as our guide, we aim to exceed expectations, crafting environments that inspire and delight.",
    photo: photos.bedroom,
  },
};

export const contactUsPage = {
  title: "Contact Us",
  metaDescription:
    "Call, email or visit MJ Interior in Koparkhairne, Navi Mumbai for a personalised interior design consultation.",
  heading: "Contact Us",
  description:
    "For personalized interior design solutions, contact our expert team. We transform spaces to reflect your style. Schedule a consultation to bring your vision to life.",
  visit: {
    smallHeading: "Come Visit Us",
    heading: "Welcome to our office",
  },
  office: {
    heading: "Head Office",
    description:
      "Step into our main office and embark on a journey of personalized interior design solutions! Come visit us and let's reimagine your surroundings together!",
    photo: photos.tvUnit,
  },
};

// Call-to-action panel above the footer
export const callToAction = {
  heading: "Let's create your personal paradise",
  description:
    "Tell us about your space. We'll visit, understand what you need and share a clear quote, with no obligation.",
};

export const footer = {
  pagesHeading: "Company",
  servicesHeading: "Services",
  contactHeading: "Contact",
};
