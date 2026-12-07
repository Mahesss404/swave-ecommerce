export interface CategoryContent {
  tagline: string;
  heading: string;
  description: string;
  features: string[];
}

export const categoryContent: Record<string, CategoryContent> = {
  pendant: {
    tagline: "COMING SOON",
    heading: "Coming Soon.",
    description:
      "We're working on something new. Stay tuned for upcoming Nuesa releases.",
    features: [],
  },
  ring: {
    tagline: "COMING SOON",
    heading: "Coming Soon.",
    description:
      "We're working on something new. Stay tuned for upcoming Nuesa releases.",
    features: [],
  },
  necklace: {
    tagline: "COMING SOON",
    heading: "Coming Soon.",
    description:
      "We're working on something new. Stay tuned for upcoming Nuesa releases.",
    features: [],
  },
  bracelet: {
    tagline: "COMING SOON",
    heading: "Coming Soon.",
    description:
      "We're working on something new. Stay tuned for upcoming Nuesa releases.",
    features: [],
  },
  earring: {
    tagline: "COMING SOON",
    heading: "Coming Soon.",
    description:
      "We're working on something new. Stay tuned for upcoming Nuesa releases.",
    features: [],
  },
  keychain: {
    tagline: "CHRISTMAS EDITION",
    heading: "Future Keychain, X-Mas Edition.",
    description:
      "We believe technology should be more than just functional. It should be expressive, playful, and personal. Introducing our interactive mini robot keychain — a pocket-sized companion featuring playful expressions, offline mini-games, and a built-in Pomodoro timer. Designed with a mischievous little devil character and finished with a festive Santa hat, it's a little reminder that technology can be fun, too.",
    features: [
      "Expressive digital eyes with playful character animations.",
      "Five offline mini-games, ready whenever you need a little break.",
      "Built-in Pomodoro timer for your everyday focus sessions.",
      "Compact, rechargeable, and designed to go wherever you go.",
    ],
  },
};

export const defaultCategoryContent: CategoryContent = {
  tagline: "Objects to keep",
  heading: "Made to be worn.",
  description:
    "Koleksi Swave menghadirkan perhiasan dengan karakter kuat, dibuat dengan material premium untuk menemani gerak sehari-hari.",
  features: [
    "Material premium, tahan lama",
    "Hand-finished di tiap piece",
    "Desain terbatas, tidak diproduksi masal",
    "Dikemas dengan kotak Swave",
  ],
};

export const categoryHeroVideo: Record<string, string> = {
  keychain: "/videos/keychain-hero.mp4",
};
