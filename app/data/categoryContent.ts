export interface CategoryContent {
  tagline: string;
  heading: string;
  description: string;
  features: string[];
}

export const categoryContent: Record<string, CategoryContent> = {
  pendant: {
    tagline: "Small sculptures, worn close",
    heading: "Pendants with presence.",
    description:
      "Setiap pendant Swave dirancang sebagai objek kecil yang punya cerita. Bentuknya tidak biasa, tapi terasa akrab begitu dipakai — menggantung dekat dengan gerak sehari-hari.",
    features: [
      "Dituang dari perak 925 bersertifikat",
      "Finishing anti tarnish, tahan dipakai harian",
      "Setiap bentuk melalui proses hand-finishing",
      "Dikemas dengan kain pembersih & kotak Swave",
    ],
  },
  ring: {
    tagline: "Bentuk yang menempel di tangan",
    heading: "Rings, re-imagined.",
    description:
      "Cincin Swave bermain dengan tekstur dan lekuk yang tidak biasa, dibuat untuk jadi bagian dari gestur tangan sehari-hari, bukan sekadar perhiasan yang disimpan.",
    features: [
      "Perak 925 dengan ketebalan band yang nyaman",
      "Tersedia penyesuaian ukuran gratis",
      "Permukaan hand-textured, tidak ada dua yang identik",
      "Dikemas dengan kotak Swave",
    ],
  },
  necklace: {
    tagline: "Rantai dengan karakter",
    heading: "Necklaces that move.",
    description:
      "Kalung Swave dibuat dengan link yang berat dan solid, memberi gerak dan bunyi yang khas setiap kali dipakai — berani tanpa jadi berlebihan.",
    features: [
      "Link rantai solid, tidak mudah kusut",
      "Kunci pengait kokoh, aman dipakai aktif",
      "Perak 925 dengan lapisan anti tarnish",
      "Dikemas dengan kotak Swave",
    ],
  },
  bracelet: {
    tagline: "Melingkar, bukan sekadar manis",
    heading: "Bracelets with grip.",
    description:
      "Gelang Swave memadukan bentuk sculptural dengan kenyamanan harian — cukup ringan untuk dilupakan, cukup unik untuk diperhatikan.",
    features: [
      "Desain cuff & chain yang fleksibel di pergelangan",
      "Perak 925, tahan lama dan tidak mudah berubah warna",
      "Finishing halus, aman untuk kulit sensitif",
      "Dikemas dengan kotak Swave",
    ],
  },
  earring: {
    tagline: "Detail kecil, kesan besar",
    heading: "Earrings, unmissable.",
    description:
      "Anting Swave dirancang untuk jadi titik fokus — dari hoop besar sampai bentuk sculptural, dibuat ringan supaya nyaman dipakai seharian.",
    features: [
      "Ringan, nyaman dipakai dari pagi sampai malam",
      "Pin hypoallergenic, aman untuk telinga sensitif",
      "Perak 925 dengan finishing anti tarnish",
      "Dikemas dengan kotak Swave",
    ],
  },
  keychain: {
    tagline: "JDM collab, mega edition",
    heading: "Mega Keychain, livery edition.",
    description:
      "Mega Keychain adalah companion robot kecil hasil kolaborasi Swave dengan budaya JDM — tiap unit dibalut livery ikonik (Silvia, Skyline, Kenmeri) dan punya reaksi gyroscope sendiri setiap kali digantung atau digoyang. Dirilis terbatas, bukan sekadar gantungan kunci.",
    features: [
      "Gyroscope-reactive, bereaksi terhadap gerakan dan goncangan",
      "30+ animasi LED eksklusif di tiap unit",
      "Baterai USB-C rechargeable, fully wireless",
      "Edisi livery terbatas dengan nomor seri",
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
