export interface FloralAsset {
  id: string;
  name: string;
  indonesianName: string;
  texturePath: string;
  fallbackPath: string;
  aspect: number; // width / height
  role: "focal" | "accent" | "foliage" | "hero";
  isTemporary?: boolean;
}

export interface AssemblyChapter {
  id: "choose" | "dance" | "wrap" | "tie" | "made";
  index: string;
  range: [number, number];
  eyebrow: string;
  headline: string;
  indonesianSub: string;
  description: string;
  detailNote: string;
}

export interface BouquetStyleItem {
  id: string;
  name: string;
  subtitle: string;
  indonesianTag: string;
  description: string;
  paletteNotes: string[];
  flowerList: string;
  image: string;
  accentColor: string;
  proportions: "tall" | "classic" | "petite" | "wide";
}

export interface InspirationItem {
  id: string;
  title: string;
  occasion: "Romantis" | "Ulang Tahun" | "Wisuda" | "Apresiasi" | "Keseharian";
  caption: string;
  flowers: string;
  image: string;
  aspectClass: string;
  offsetClass: string;
  presetStyle: string;
}

export interface FeelingOption {
  id: string;
  englishPhrase: string;
  indonesianMeaning: string;
  letterSalutation: string;
  letterBody: string;
  letterSignoff: string;
  recommendedBouquet: string;
  floralRecipe: string;
  paperAndRibbon: string;
  image: string;
  waxSealColor: string;
  accentTint: string;
}

export const BOTANICAL_ASSETS: Record<string, FloralAsset> = {
  dustyRose: {
    id: "dustyRose",
    name: "Dusty Pink Garden Rose",
    indonesianName: "Mawar Dusty Pink",
    texturePath: "/assets/cutouts/rose-dusty-pink.png",
    fallbackPath: "/assets/cutouts/rose-dusty-pink.png",
    aspect: 0.75,
    role: "focal",
  },
  blushPeony: {
    id: "blushPeony",
    name: "Blush Peony",
    indonesianName: "Peony Blush",
    texturePath: "/assets/cutouts/peony-blush.png",
    fallbackPath: "/assets/cutouts/peony-blush.png",
    aspect: 0.75,
    role: "focal",
  },
  ivoryTulip: {
    id: "ivoryTulip",
    name: "Ivory French Tulip",
    indonesianName: "Tulip Gading",
    texturePath: "/assets/cutouts/tulip-ivory.png",
    fallbackPath: "/assets/cutouts/tulip-ivory.png",
    aspect: 0.75,
    role: "accent",
  },
  eucalyptusSprig: {
    id: "eucalyptusSprig",
    name: "Silver Eucalyptus & Baby's Breath",
    indonesianName: "Eucalyptus & Baby's Breath",
    texturePath: "/assets/cutouts/eucalyptus-sprig.png",
    fallbackPath: "/assets/cutouts/eucalyptus-sprig.png",
    aspect: 0.75,
    role: "foliage",
  },
  heroBouquet: {
    id: "heroBouquet",
    name: "Signature Korean Atelier Bouquet",
    indonesianName: "Buket Signature Bloom Studio",
    texturePath: "/assets/cutouts/hero-bouquet-full.png",
    fallbackPath: "/assets/cutouts/hero-bouquet-full.png",
    aspect: 0.75,
    role: "hero",
  },
};

export const ASSEMBLY_CHAPTERS: AssemblyChapter[] = [
  {
    id: "choose",
    index: "01",
    range: [0.0, 0.21],
    eyebrow: "Scene A — Choose Your Blooms",
    headline: "Mulai dari kelopak yang berbicara.",
    indonesianSub: "Pilih setiap tangkai sesuai suasana hatimu.",
    description:
      "Mawar dusty pink yang lembut, peony blush yang mekar penuh, tulip gading yang anggun, dan helai eucalyptus segar — tiap batang dipilih satu per satu di meja atelier kami.",
    detailNote: "4 varietas botani pilihan • tekstur kelopak segar",
  },
  {
    id: "dance",
    index: "02",
    range: [0.21, 0.44],
    eyebrow: "Scene B — Let Them Dance Together",
    headline: "Biarkan tiap tangkai menemukan iramanya.",
    indonesianSub: "Teknik spiral hand-tied khas florist Korea.",
    description:
      "Tangkai-tangkai berkumpul ke satu titik ikat alami. Setiap bunga dimiringkan perlahan agar kelopak saling bertumpuk ringan tanpa terasa padat — menciptakan siluet yang bernapas.",
    detailNote: "Komposisi spiral alami • keseimbangan ruang & kedalaman",
  },
  {
    id: "wrap",
    index: "03",
    range: [0.44, 0.68],
    eyebrow: "Scene C — Wrap It Beautifully",
    headline: "Lipatan kertas yang memeluk lembut.",
    indonesianSub: "Lapisan porcelain ivory & petal pink.",
    description:
      "Kertas florist matte berwarna gading hadir pertama sebagai pelapis dalam, disusul lapisan luar dusty pink dengan lipatan berdimensi yang membingkai bunga layaknya gaun couture.",
    detailNote: "2 lapisan kertas matte Korea • lipatan organik bertekstur",
  },
  {
    id: "tie",
    index: "04",
    range: [0.68, 0.86],
    eyebrow: "Scene D — Tie It With Love",
    headline: "Simpul pita satin dan sepucuk pesan.",
    indonesianSub: "Sentuhan akhir yang menyimpan cerita.",
    description:
      "Sehelai pita satin biru pucat melingkari titik ikat dengan simpul lembut yang menjuntai, ditemani kartu ucapan kecil yang terselip hangat di antara kelopak.",
    detailNote: "Pita satin ribbon blue • kartu pesan personal",
  },
  {
    id: "made",
    index: "05",
    range: [0.86, 1.0],
    eyebrow: "Scene E — Made By You",
    headline: "Now, make one of your own.",
    indonesianSub: "Satu buket utuh, lahir dari pilihanmu sendiri.",
    description:
      "Dari tangkai terpisah hingga buket yang siap diberikan — kini giliranmu merangkai komposisi bunga, warna kertas, dan pita yang sepenuhnya milikmu.",
    detailNote: "Siap dikustomisasi di Studio Perangkai",
  },
];

export const BOUQUET_STYLES: BouquetStyleItem[] = [
  {
    id: "korean-classic",
    name: "Korean Classic",
    subtitle: "Airy Fan Silhouette",
    indonesianTag: "Paling Digemari",
    description:
      "Siluet kipas yang lapang dengan lapisan kertas ivory dan petal pink yang membingkai tulip gading, mawar dusty, serta baby's breath.",
    paletteNotes: ["#FFFCF6", "#F5DCE5", "#C5D6E4"],
    flowerList: "Tulip Gading, Mawar Dusty Pink, Baby's Breath, Eucalyptus",
    image: "/assets/editorial/style-korean-classic.png",
    accentColor: "#F5DCE5",
    proportions: "tall",
  },
  {
    id: "round-romantic",
    name: "Round & Romantic",
    subtitle: "Lush Soft Dome",
    indonesianTag: "Klasik Romantis",
    description:
      "Kubah kelopak yang penuh dan lembut dari peony blush dan mawar taman, dibalut kertas matte hangat dan pita vintage rose.",
    paletteNotes: ["#F5DCE5", "#BD8499", "#FFFCF6"],
    flowerList: "Peony Blush, Mawar Taman, Ranunculus Krim",
    image: "/assets/editorial/style-round-romantic.png",
    accentColor: "#EED2DC",
    proportions: "classic",
  },
  {
    id: "little-thumbelina",
    name: "Little Thumbelina",
    subtitle: "Petite Poetic Bundle",
    indonesianTag: "Manis & Ringkas",
    description:
      "Buket mungil penuh pesona berisi kamomil butter-yellow, spray rose blush, dan dedaunan pistachio — hangat untuk kejutan kecil.",
    paletteNotes: ["#F7E6A9", "#CED9B7", "#F5DCE5"],
    flowerList: "Kamomil Kuning Mentega, Spray Rose Blush, Pistachio Leaf",
    image: "/assets/editorial/style-little-thumbelina.png",
    accentColor: "#F7E6A9",
    proportions: "petite",
  },
  {
    id: "wild-garden",
    name: "Wild Garden",
    subtitle: "Organic Meadow Flow",
    indonesianTag: "Alami & Bebas",
    description:
      "Seperti baru dipetik dari taman pagi — tangkai yang tumbuh bebas dengan dedaunan pistachio menjuntai dan kertas katun alami.",
    paletteNotes: ["#CED9B7", "#FFFCF6", "#A18A76"],
    flowerList: "Mawar Kebun, Tulip Krim, Astrantia, Eucalyptus Menjuntai",
    image: "/assets/editorial/style-wild-garden.png",
    accentColor: "#CED9B7",
    proportions: "wide",
  },
  {
    id: "asymmetrical",
    name: "Asymmetrical",
    subtitle: "Sculptural Editorial",
    indonesianTag: "Artistik & Modern",
    description:
      "Garis diagonal dramatis terinspirasi seni merangkai kontemporer, memadukan peony blush dan lengkung tulip dalam lipatan arsitektural.",
    paletteNotes: ["#BD8499", "#A18A76", "#FFFCF6"],
    flowerList: "Peony Blush, Tulip Lengkung, Mawar Mauve, Ranting Eucalyptus",
    image: "/assets/editorial/style-asymmetrical.png",
    accentColor: "#E5D5DC",
    proportions: "tall",
  },
  {
    id: "simply-yours",
    name: "Simply Yours",
    subtitle: "Pure Mono-Botanical",
    indonesianTag: "Minimalis Elegan",
    description:
      "Sembilan tangkai tulip gading murni dalam kertas porcelain ivory bersih dan sehelai pita satin biru pucat. Tenang, jujur, tak lekang waktu.",
    paletteNotes: ["#FFFCF6", "#C5D6E4", "#CED9B7"],
    flowerList: "9 Tangkai Tulip Prancis Gading, Daun Tulip Segar",
    image: "/assets/editorial/style-simply-yours.png",
    accentColor: "#C5D6E4",
    proportions: "classic",
  },
];

export const INSPIRATION_WALL_ITEMS: InspirationItem[] = [
  {
    id: "inspo-1",
    title: "Surat Pagi di Seoul",
    occasion: "Romantis",
    caption: "Untuk hari ketika 'aku sayang kamu' terasa kurang panjang.",
    flowers: "Peony Blush • Tulip Gading • Pita Ribbon Blue",
    image: "/assets/editorial/style-korean-classic.png",
    aspectClass: "aspect-[3/4]",
    offsetClass: "md:mt-0",
    presetStyle: "Korean Classic",
  },
  {
    id: "inspo-2",
    title: "Mentari Wisuda",
    occasion: "Wisuda",
    caption: "Kuning mentega dan pistachio untuk merayakan langkah besar.",
    flowers: "Ranunculus Kuning • Tulip Krim • Eucalyptus",
    image: "/assets/editorial/inspo-graduation.png",
    aspectClass: "aspect-[4/5]",
    offsetClass: "md:mt-20",
    presetStyle: "Wild Garden",
  },
  {
    id: "inspo-3",
    title: "Kue & Kelopak",
    occasion: "Ulang Tahun",
    caption: "Manis, ringan, dan penuh warna pastel yang ceria.",
    flowers: "Mawar Dusty • Peony • Baby's Breath",
    image: "/assets/editorial/inspo-birthday.png",
    aspectClass: "aspect-[4/3]",
    offsetClass: "md:-mt-6",
    presetStyle: "Round & Romantic",
  },
  {
    id: "inspo-4",
    title: "Terima Kasih yang Hangat",
    occasion: "Apresiasi",
    caption: "Nuansa moka dan krem yang tenang untuk orang yang selalu ada.",
    flowers: "Mawar Cappuccino • Lisianthus Blush • Linen Ivory",
    image: "/assets/editorial/inspo-appreciation.png",
    aspectClass: "aspect-[4/5]",
    offsetClass: "md:mt-12",
    presetStyle: "Asymmetrical",
  },
  {
    id: "inspo-5",
    title: "Bunga Tanpa Alasan",
    occasion: "Keseharian",
    caption: "Karena hari biasa pun pantas mendapat sedikit keindahan.",
    flowers: "Tulip Gading Murni • Pita Satin Biru Pucat",
    image: "/assets/editorial/style-simply-yours.png",
    aspectClass: "aspect-[3/4]",
    offsetClass: "md:-mt-16",
    presetStyle: "Simply Yours",
  },
  {
    id: "inspo-6",
    title: "Kebun Sore Hari",
    occasion: "Romantis",
    caption: "Tangkai liar yang terikat longgar seperti angin musim semi.",
    flowers: "Mawar Taman • Astrantia • Dedaunan Pistachio",
    image: "/assets/editorial/style-wild-garden.png",
    aspectClass: "aspect-[4/5]",
    offsetClass: "md:mt-8",
    presetStyle: "Wild Garden",
  },
];

export const FEELING_OPTIONS: FeelingOption[] = [
  {
    id: "love",
    englishPhrase: "I love you.",
    indonesianMeaning: "Untuk cinta yang lembut dan tulus",
    letterSalutation: "Untuk kamu yang selalu jadi rumah,",
    letterBody:
      "Tidak perlu menunggu hari istimewa untuk mengingatkanmu betapa berartinya kamu. Semoga kelopak peony dan mawar lembut ini menemani harimu seperti caramu menenangkan hariku.",
    letterSignoff: "Dengan segenap hati",
    recommendedBouquet: "Round & Romantic — Blush Peony Edition",
    floralRecipe: "Peony Blush, Mawar Dusty Pink, Baby's Breath",
    paperAndRibbon: "Kertas Petal Pink & Porcelain Ivory • Pita Vintage Rose",
    image: "/assets/editorial/style-round-romantic.png",
    waxSealColor: "#BD8499",
    accentTint: "#F5DCE5",
  },
  {
    id: "proud",
    englishPhrase: "I'm proud of you.",
    indonesianMeaning: "Merayakan kerja keras & pencapaian",
    letterSalutation: "Selamat atas langkah barumu,",
    letterBody:
      "Aku tahu berapa banyak malam panjang dan usaha diam-diam yang membawamu sampai di sini. Kamu melakukannya dengan luar biasa — hari ini seluruh bunga mekar untukmu.",
    letterSignoff: "Selalu mendukungmu",
    recommendedBouquet: "Mentari Wisuda — Butter Yellow & Ivory",
    floralRecipe: "Ranunculus Kuning Mentega, Tulip Gading, Eucalyptus",
    paperAndRibbon: "Kertas Krim & Pistachio Matte • Pita Satin Ivory",
    image: "/assets/editorial/inspo-graduation.png",
    waxSealColor: "#C8A85B",
    accentTint: "#F7E6A9",
  },
  {
    id: "thankyou",
    englishPhrase: "Thank you for everything.",
    indonesianMeaning: "Rasa terima kasih yang hangat",
    letterSalutation: "Terima kasih sudah selalu hadir,",
    letterBody:
      "Untuk kesabaran, kebaikan kecil yang sering tak terucap, dan waktu yang kamu bagi tanpa ragu. Rangkaian hangat ini hanyalah sebagian kecil dari rasa syukurku padamu.",
    letterSignoff: "Penuh rasa terima kasih",
    recommendedBouquet: "Warm Mocha Appreciation — Atelier Edition",
    floralRecipe: "Mawar Cappuccino, Lisianthus Blush, Baby's Breath",
    paperAndRibbon: "Kertas Linen Ivory & Mocha • Pita Satin Warm Mocha",
    image: "/assets/editorial/inspo-appreciation.png",
    waxSealColor: "#A18A76",
    accentTint: "#EFE6D8",
  },
  {
    id: "deserve",
    englishPhrase: "You deserve flowers, too.",
    indonesianMeaning: "Pengingat lembut untuk diri sendiri atau sahabat",
    letterSalutation: "Hai kamu, tarik napas sebentar ya,",
    letterBody:
      "Kamu sudah melewati minggu ini sebaik mungkin. Tidak harus menunggu perayaan besar — kamu selalu pantas menerima bunga segar di atas mejamu hari ini.",
    letterSignoff: "Peluk hangat dari jauh",
    recommendedBouquet: "Simply Yours — Nine Ivory Tulips",
    floralRecipe: "Tulip Prancis Gading, Daun Tulip Segar",
    paperAndRibbon: "Kertas Porcelain Ivory • Pita Satin Ribbon Blue",
    image: "/assets/editorial/style-simply-yours.png",
    waxSealColor: "#8FAAC0",
    accentTint: "#C5D6E4",
  },
];

export const FLOWER_GUIDE_NOTES = [
  {
    name: "Mawar Dusty Pink",
    meaning: "Kelembutan, kasih sayang yang tenang, dan keanggunan klasik.",
    care: "Potong batang miring 2 cm dan ganti air sejuk tiap 2 hari.",
    swatch: "#BD8499",
  },
  {
    name: "Peony Blush",
    meaning: "Romansa yang mekar perlahan, harapan baik, dan kehangatan.",
    care: "Jauhkan dari sinar matahari langsung agar kelopak mekar bertahap.",
    swatch: "#F5DCE5",
  },
  {
    name: "Tulip Gading",
    meaning: "Ketulusan, awal baru, dan perhatian yang sederhana namun dalam.",
    care: "Tulip terus tumbuh mengikuti cahaya — beri air secukupnya di dasar vas.",
    swatch: "#F7E6A9",
  },
  {
    name: "Eucalyptus & Baby's Breath",
    meaning: "Ketenangan, napas segar, dan pengikat harmoni antar kelopak.",
    care: "Tahan lama bahkan setelah dikeringkan sebagai kenang-kenangan.",
    swatch: "#CED9B7",
  },
];
