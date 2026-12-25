export const siteConfig = {
  name: "Rkyves",
  tagline: "Technology built around your business",
  description:
    "Rkyves builds websites, online stores and business software, then looks after the hosting, security, backups and updates underneath them.",
  url: "https://www.rkyves.com",
  pronunciation: "archives",
};

export const contactInfo = {
  email: "hello@rkyves.com",
  phone: "+91 76660 71619",
  whatsapp: "+917666071619",
  whatsappMessage: "Hello Rkyves, I would like to discuss a project.",
  address: "India",
  city: "Mumbai, India",
  replyTime: "We reply within 1 to 2 business days.",
};

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/#clients", label: "Work" },
  { href: "/cullinos", label: "Cullinos" },
  { href: "/about", label: "About" },
] as const;

export type Item = { title: string; description: string };

/** What Rkyves looks after once a site or system is live. */
export const careItems: Item[] = [
  {
    title: "Hosting and delivery",
    description:
      "Fast, reliable cloud hosting, with your pages delivered from close to each visitor.",
  },
  {
    title: "Security",
    description:
      "HTTPS certificates, firewall rules and protection from common threats.",
  },
  {
    title: "Backups",
    description: "An automatic copy every day, and restores we have tested.",
  },
  {
    title: "Monitoring",
    description:
      "Health checks day and night, with an instant alert when something breaks.",
  },
  {
    title: "Updates",
    description:
      "Security patches and software updates, done before they become your problem.",
  },
];

export type Service = {
  /** Also the anchor on /services, so keep it stable. */
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
};

export const hostingService: Service = {
  id: "hosting",
  title: "Hosting and infrastructure",
  shortDescription:
    "Hosting, security, backups, monitoring and updates for what you run online.",
  description:
    "We take care of the technical side of your website or software: hosting, deployment, maintenance and ongoing support.",
  features: [
    "Automated deployment",
    "Performance monitoring",
    "Ongoing technical support",
  ],
};

export const buildServices: Service[] = [
  {
    id: "websites",
    title: "Websites and online stores",
    shortDescription:
      "Designed around your brand, your products and your customers, and easy to use on a phone.",
    description:
      "Your website or store is designed around your brand, your products and your customers, not around a fixed template. It is laid out for phones first.",
    features: [
      "Custom design for your brand",
      "Layouts made for phones first",
      "Online store setup",
      "Product catalogues and collections",
      "A structure search engines can read",
    ],
  },
  {
    id: "admin-panel",
    title: "Admin panels",
    shortDescription:
      "Change products, orders and pages yourself, with no technical knowledge.",
    description:
      "Every website can come with an admin panel, where you manage products, catalogues, orders, pages and other business information without needing technical knowledge.",
    features: [
      "Products and catalogues",
      "Order tracking and fulfilment",
      "Pages and content",
      "A dashboard that is easy to follow",
      "No coding",
    ],
  },
  {
    id: "integrations",
    title: "Integrations",
    shortDescription:
      "Payment gateways, WhatsApp, search tools, and moving your existing catalogue across.",
    description:
      "We connect your site to the services your business needs, such as payment gateways, WhatsApp and search tools, and move your existing products across.",
    features: [
      "Payment gateways",
      "WhatsApp for business",
      "Search engine tools",
      "Product and catalogue migration",
      "Steps made for the way you work",
    ],
  },
  {
    id: "erp-pos",
    title: "ERP and POS software",
    shortDescription:
      "Stock, billing, purchasing and reports in one place, for one shop or several.",
    description:
      "We build the software that runs the working day: stock, billing, purchasing and reports in one place, for one shop or several.",
    features: [
      "Stock management",
      "Point of sale",
      "Sales and purchase tracking",
      "Reports",
      "More than one location",
    ],
  },
];

/** In the order the site lists them. */
export const services: Service[] = [...buildServices, hostingService];

export const projectSteps: Item[] = [
  {
    title: "Talk",
    description: "You tell us how the business works and what is slowing it down.",
  },
  {
    title: "Agree",
    description:
      "You get a written proposal with the scope, the dates and the price.",
  },
  {
    title: "Build",
    description: "You review the work as it takes shape, and approve it.",
  },
  {
    title: "Keep it running",
    description: "Hosting, backups, monitoring and updates stay with us.",
  },
];

export const aboutContent = {
  promise: "We do not hand over a website and disappear.",
  founder:
    "Rkyves is led by Akshay Patil, a DevOps engineer in Mumbai. We learn how your business runs, build around that, and stay to keep it working.",
  why: [
    "A business should not have to depend on several complicated tools, developers and platforms to run its online side. Rkyves brings them together in one place.",
    "So we start with how your business actually works, and then provide the technology that supports it. That holds for a retailer, a manufacturer, a service provider, a restaurant or a startup.",
  ],
  approach: [
    {
      title: "Made for you",
      description: "Custom design instead of a generic template.",
    },
    {
      title: "Simple to run",
      description: "Practical tools that your own staff can use.",
    },
    {
      title: "Room to grow",
      description: "Technology that scales when the business does.",
    },
    {
      title: "Reliable underneath",
      description: "Hosting and infrastructure you don’t have to think about.",
    },
    {
      title: "Always improving",
      description: "Support and improvements that carry on after launch.",
    },
    {
      title: "Built to fit",
      description: "Solutions shaped by what your business needs.",
    },
  ] satisfies Item[],
  growth: [
    { title: "Website", description: "Start with a professional place online." },
    { title: "Online store", description: "Add selling when you are ready." },
    { title: "Admin panel", description: "Manage everything from one place." },
    {
      title: "Cullinos",
      description: "For restaurants: billing, kitchen, stock and GST.",
    },
  ] satisfies Item[],
  vision: "To make professional technology accessible to every growing business.",
};

export const cullinosProduct = {
  name: "Cullinos",
  tagline: "Restaurant Operating System",
  description:
    "Cullinos runs a restaurant from one place: billing, kitchen screens, floor staff, guest ordering, stock and GST.",
  url: "https://cullinos.com",
  features: [
    "Billing counter and kitchen screens",
    "Waiter app and QR ordering for guests",
    "Menu, tables and orders in one place",
    "Stock, recipes and purchasing",
    "GST billing for India",
    "Keeps working when the connection drops",
    "Several outlets under one account",
  ],
  pricingUrl: "https://cullinos.com/pricing",
  // Keep in sync with MARKETING_PLANS in the cullinos repo (packages/shared/src/marketing.ts).
  plans: [
    { name: "Starter", price: "₹499/mo", limits: "1 outlet · 5 users · 2 terminals" },
    { name: "QSR / Food SMB", price: "₹999/mo", limits: "1 outlet · 8 users · 3 terminals" },
    { name: "Professional", price: "₹1,499/mo", limits: "3 outlets · 20 users · 10 terminals" },
    { name: "Enterprise", price: "Custom", limits: "50 outlets · 200 users · 100 terminals" },
    { name: "Hospitality", price: "Custom", limits: "100 outlets · 500 users · 200 terminals" },
  ],
};

export const serviceInterestOptions = [
  { value: "", label: "Choose a service (optional)" },
  { value: "websites", label: "Websites and online stores" },
  { value: "admin-panel", label: "Admin panel" },
  { value: "integrations", label: "Integrations" },
  { value: "cullinos", label: "Cullinos for restaurants" },
  { value: "erp-pos", label: "ERP and POS software" },
  { value: "hosting", label: "Hosting and infrastructure" },
  { value: "other", label: "Something else, or not sure yet" },
];

export function getServiceInterestLabel(value?: string) {
  if (!value) return "Not specified";
  return serviceInterestOptions.find((o) => o.value === value)?.label ?? value;
}

export function getWhatsAppUrl(message?: string) {
  const phone = contactInfo.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(message ?? contactInfo.whatsappMessage);
  return `https://wa.me/${phone}?text=${text}`;
}

export function getTelUrl() {
  return `tel:${contactInfo.phone.replace(/[^\d+]/g, "")}`;
}

export function getMailtoUrl(subject = "Inquiry from Rkyves Website") {
  return `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}`;
}
