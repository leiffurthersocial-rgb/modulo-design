/**
 * Lumen — a fictional adaptive-lighting company. All names, people and
 * publications below are invented for Modulo's sample site.
 */
export const lumen = {
  brand: "Lumen",
  nav: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    eyebrow: "Introducing Lumen 2",
    title: ["Light, made", "simple."],
    body: "Adaptive home lighting that follows the sun — bright and cool through the day, warm and low by evening. No hub, no fuss.",
    primary: "Shop Halo",
    secondary: "See how it works",
    issue: "Issue 02 · The spring collection",
    byline: "Words by the Lumen studio · 4 min read",
    caption: "Halo pendant, brass finish, at dusk.",
    terminal: [
      { prompt: true, text: 'lumen scene set "Wind down" --room living' },
      { prompt: false, text: "✓ 6 lights · 2700K · 35% · fade 20m" },
      { prompt: true, text: "lumen schedule follow-sun --enable" },
      { prompt: false, text: "✓ Following the sun in 4 rooms" },
    ],
  },
  press: ["Brightwater Review", "Meridian Living", "The Lantern Post", "Lowhouse", "Kettle & Beam"],
  features: [
    {
      icon: "sun",
      title: "Follows the sun",
      body: "Colour temperature glides from 6500K at noon to 2700K at dusk, all on its own.",
    },
    {
      icon: "scenes",
      title: "Scenes in one tap",
      body: "Morning, Focus, Dinner, Wind down — or build your own in seconds.",
    },
    {
      icon: "wave",
      title: "Silent & flicker-free",
      body: "Driver-level dimming down to 0.1% with no hum and no visible flicker.",
    },
    {
      icon: "offline",
      title: "Works offline",
      body: "Everything runs locally. If the internet goes, your lights don't.",
    },
    {
      icon: "leaf",
      title: "Energy aware",
      body: "Daylight sensing dims lights you don't need — about 38% less energy.",
    },
    {
      icon: "bolt",
      title: "Two-minute setup",
      body: "Screw in, tap your phone to the base, done. No hub to hide.",
    },
  ],
  testimonials: [
    {
      quote:
        "Our evenings finally feel like evenings. I stopped noticing the lights — which is exactly the point.",
      name: "Maya Okafor",
      role: "Architect, Lagos",
    },
    {
      quote:
        "Setup took less time than unboxing. Halo is the first smart light that looks like furniture.",
      name: "Tomás Lindqvist",
      role: "Product designer",
    },
    {
      quote: "The sunrise scene replaced my alarm. I didn't expect lighting to change my mornings.",
      name: "Priya Raman",
      role: "Night-shift nurse",
    },
  ],
  plans: [
    {
      name: "Free",
      monthly: 0,
      yearly: 0,
      blurb: "Everything you need for one home.",
      features: ["Up to 10 lights", "Scenes & schedules", "Local control"],
      featured: false,
    },
    {
      name: "Plus",
      monthly: 4,
      yearly: 40,
      blurb: "The full follow-the-sun experience.",
      features: ["Unlimited lights", "Follow-the-sun", "Away mode", "Sunrise alarm"],
      featured: true,
    },
    {
      name: "Studio",
      monthly: 12,
      yearly: 120,
      blurb: "For multiple homes and tinkerers.",
      features: ["Everything in Plus", "Multiple homes", "Automations API", "Priority support"],
      featured: false,
    },
  ],
  faq: [
    {
      q: "Do I need a hub?",
      a: "No. Every Lumen light talks to its neighbours directly; your phone sets them up over Bluetooth.",
    },
    {
      q: "Does it work without internet?",
      a: "Yes. Scenes, schedules and follow-the-sun run on the lights themselves. Internet is only used for remote access.",
    },
    {
      q: "Which fixtures are compatible?",
      a: "Bulbs fit E26/E27 and GU10 sockets. Halo, Orb and Line are complete fixtures.",
    },
    {
      q: "Can I return it?",
      a: "You have 60 days to live with Lumen. If it isn't for you, send it back for a full refund.",
    },
    {
      q: "What happens to my data?",
      a: "Your schedules stay on your devices. Lumen accounts are optional and we never sell data.",
    },
  ],
  products: [
    { id: "halo", name: "Halo", kind: "Pendant", price: 249 },
    { id: "orb", name: "Orb", kind: "Table lamp", price: 159 },
    { id: "line", name: "Line", kind: "Light strip", price: 89 },
  ],
  halo: {
    finishes: [
      { id: "chalk", name: "Chalk", color: "#ece8e1" },
      { id: "graphite", name: "Graphite", color: "#3b3b3d" },
      { id: "brass", name: "Brass", color: "#b08d57" },
    ],
    sizes: [
      { id: "40", name: "40 cm", extra: 0 },
      { id: "60", name: "60 cm", extra: 80 },
    ],
    specs: [
      ["Light output", "1,800 lm"],
      ["Colour temperature", "2700–6500 K"],
      ["Colour rendering", "CRI 95+"],
      ["Dimming", "0.1–100%, flicker-free"],
      ["Power", "22 W"],
      ["Diameter", "40 or 60 cm"],
      ["Cable", "2 m, adjustable"],
      ["Warranty", "5 years"],
    ],
    inBox: ["Halo pendant", "Ceiling canopy & fixings", "2 m textile cable", "Quick-start card"],
    rating: 4.8,
    reviews: 312,
    reviewList: [
      {
        name: "Jun Park",
        stars: 5,
        title: "Changed how our kitchen feels",
        body: "The warm shift in the evening is subtle but you notice when it's off. Brass finish is gorgeous.",
      },
      {
        name: "Elena Sorensen",
        stars: 4,
        title: "Beautiful, setup was quick",
        body: "Wish the cable came in black, otherwise perfect. Dims lower than any light I've owned.",
      },
    ],
  },
  footer: [
    { title: "Products", links: ["Halo", "Orb", "Line", "Bulbs"] },
    { title: "Company", links: ["About", "Journal", "Careers", "Press"] },
    { title: "Support", links: ["Setup guide", "Returns", "Warranty", "Contact"] },
  ],
} as const

export type FeatureIcon = (typeof lumen.features)[number]["icon"]
