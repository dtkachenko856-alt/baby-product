export const photos = {
  winglet: "/assets/winglet.jpg",
  feeding: "/assets/feeding.jpg",
  sitting: "/assets/sitting.png",
  playing: "/assets/playing.png",
  packing: "/assets/packing.jpg",
  backpack: "/assets/backpack.png",
  founders: "/assets/founders.jpg",
  clip: "/assets/clip.jpg",
  teether: "/assets/teether.jpg",
  tether: "/assets/tether.jpg",
  bundle: "/assets/bundle.jpg",
  twin: "/assets/twin.jpg",
};
export type Product = {
  id: string;
  name: string;
  price: number;
  images: string[];
  description: string;
  soldOut?: boolean;
  original?: number;
};
export type WingletColor = {
  name: string;
  hex: string;
  images?: string[];
};
export const wingletColors: WingletColor[] = [
  { name: "Cool Gray", hex: "#a7abb1" },
  {
    name: "Soft Sage",
    hex: "#a7b5a0",
    images: [
      "/assets/winglet-sage.jpg",
      "/assets/winglet-sage-detail.jpg",
      "/assets/winglet-sage-sitting.jpg",
      "/assets/winglet-sage-bag.jpg",
    ],
  },
  {
    name: "Dusty Rose",
    hex: "#d5a6a1",
    images: [
      "/assets/winglet-rose.jpg",
      "/assets/winglet-rose-feeding.jpg",
      "/assets/winglet-rose-sitting.jpg",
      "/assets/winglet-rose-bag.jpg",
    ],
  },
  {
    name: "Warm Sand",
    hex: "#d9c3a7",
    images: [
      "/assets/winglet-sand.jpg",
      "/assets/winglet-sand-feeding.jpg",
      "/assets/winglet-sand-sitting.jpg",
      "/assets/winglet-sand-bag.jpg",
    ],
  },
];
export const products: Product[] = [
  {
    id: "winglet",
    name: "The Winglet®",
    price: 99.99,
    images: [photos.winglet, photos.feeding, photos.sitting, photos.backpack],
    description:
      "A compact, adaptable lap pillow for feeding, sitting and playing while you are seated. Includes its own travel backpack.",
  },
  {
    id: "clip",
    name: "The One-Trip Clip",
    price: 13.99,
    images: [photos.clip, "/assets/clip-alt.jpg"],
    description: "A little extra convenience for family travel.",
  },
  {
    id: "teether",
    name: "Travel Teether",
    price: 12.99,
    images: [photos.teether, "/assets/teether-alt.jpg"],
    description: "A travel-friendly essential for your little co-pilot.",
  },
  {
    id: "tether",
    name: "Toy Tether (3 Pack)",
    price: 10.99,
    images: [photos.tether, "/assets/tether-alt.jpg"],
    description: "Keep favorite toys close while you are on the go.",
  },
  {
    id: "first",
    name: "First Class Upgrade",
    price: 125,
    original: 137.96,
    images: [photos.bundle, "/assets/flight.png"],
    description: "A collection of family travel essentials.",
    soldOut: true,
  },
  {
    id: "twin",
    name: "Co-Pilot Twin Pack",
    price: 175,
    original: 199.98,
    images: [photos.twin, "/assets/twin-alt.jpg"],
    description: "Two Winglets for two seated caregivers.",
    soldOut: true,
  },
];
type WorkflowImage = {
  src: string;
  caption: string;
  contain?: boolean;
};

type WorkflowStep = {
  title: string;
  heading: string;
  text: string;
  detail: string;
  images: WorkflowImage[];
};

export const uses: WorkflowStep[] = [
  {
    title: "Prepare",
    heading: "Get comfortably seated.",
    text: "Inspect the Winglet before use. While seated, secure its adjustable waistband around your waist and make sure the straps fit snugly before placing your baby on the pillow.",
    detail: "Adjustable waistband and zipper",
    images: [
      {
        src: "/assets/workflow-strap.jpg",
        caption: "Position the waistband while seated",
        contain: true,
      },
      {
        src: "/assets/workflow-prepare.jpg",
        caption: "Fasten the waistband securely",
        contain: true,
      },
      {
        src: "/assets/workflow-detail.jpg",
        caption: "Explore the adjustable cushion and zipper",
        contain: true,
      },
    ],
  },
  {
    title: "Feeding",
    heading: "A little less juggling.",
    text: "Place your baby in a comfortable feeding position on your lap. Keep an arm supporting your baby and use the zipper to adjust the pillow height as needed.",
    detail: "Adjustable feeding height",
    images: [
      {
        src: "/assets/workflow-adjust.jpg",
        caption: "Supported bottle feeding",
      },
      { src: photos.feeding, caption: "Close-up of the feeding pillow" },
      {
        src: "/assets/workflow-feed.jpg",
        caption: "A seated feeding position at home",
      },
    ],
  },
  {
    title: "Sitting",
    heading: "Their favorite seat is yours.",
    text: "The forward-facing seat is intended for babies at least six months old who can hold their head and neck up without help. Guide the legs through the openings and keep the waistband secure.",
    detail: "Forward-facing seated position",
    images: [
      {
        src: "/assets/workflow-sit.jpg",
        caption: "Forward-facing lap position",
      },
      {
        src: "/assets/workflow-position.jpg",
        caption: "Seated parent and child",
      },
      {
        src: "/assets/workflow-plane.png",
        caption: "A little comfort during family travel",
      },
      {
        src: "/assets/workflow-plane-parent.png",
        caption: "Seated together on a flight",
      },
    ],
  },
  {
    title: "Playing",
    heading: "Little hands, big discoveries.",
    text: "Use the toy attachment tags for your child's favorite suitable toys. Stay seated with your child and supervise every play session closely.",
    detail: "Three toy attachment tags",
    images: [
      { src: photos.sitting, caption: "Exploring a favorite teether" },
      {
        src: "/assets/flight.png",
        caption: "Keeping a toy within reach in flight",
      },
      {
        src: "/assets/workflow-studio-b.jpg",
        caption: "A closer look at the toy attachments",
        contain: true,
      },
      { src: photos.playing, caption: "Another seated play moment" },
    ],
  },
  {
    title: "Packing",
    heading: "A lighter way to go.",
    text: "Once your child has been safely removed, pack the Winglet and baby essentials into the included travel backpack. Keep everything close for your next seated moment.",
    detail: "Travel backpack included",
    images: [
      {
        src: "/assets/workflow-studio-a.jpg",
        caption: "The included travel backpack",
        contain: true,
      },
      {
        src: "/assets/workflow-pack.jpg",
        caption: "Close-up of the travel bag",
      },
      { src: photos.packing, caption: "Ready for the next adventure" },
    ],
  },
];
export const faqs = [
  [
    "What makes The Winglet different?",
    "Its compact pillow and flexible positions support feeding and seated play, with an adjustable waistband and travel bag.",
  ],
  [
    "What age is it suitable for?",
    "The manufacturer recommends newborn to 36 months, up to 40 lb for seated use. Forward-facing play requires full head and neck support.",
  ],
  [
    "Can I use it as a baby carrier?",
    "The Winglet must be used with the caregiver seated. Never use it while standing or walking.",
  ],
  [
    "Is a travel bag included?",
    "Yes. Each Winglet includes a travel backpack with room for baby essentials.",
  ],
  [
    "How do I clean it?",
    "Wipe clean or hand wash with mild soap. Fasten the straps and remove accessories before machine washing on cold gentle cycle. Air dry flat.",
  ],
  [
    "How do shipping and returns work?",
    "US addresses, territories and military addresses are supported. Returns are accepted within 30 days subject to the original store policy.",
  ],
];
