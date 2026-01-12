export type Product = {
  id: string;
  name: string;
  price: number;
  image: any;
  type: "tshirt" | "vinyl" | "accessories";
  categoryLabel: string;
  description: string;
  variants?: string[];
};

/* ================= FEATURED PRODUCTS ================= */
export const featured: Product[] = [
  {
    id: "101",
    name: "Stevie Ray Vaughan Black Tee",
    price: 150000,
    image: require("../assets/images/SRVBLACKTEE.png"),
    type: "tshirt",
    categoryLabel: "T-Shirt",
    description:
      "Kaos hitam tribute Stevie Ray Vaughan. Menggunakan cotton combed premium, nyaman dipakai harian.",
    variants: ["S", "M", "L", "XL"],
  },
  {
    id: "102",
    name: "The Strokes Black Tee",
    price: 250000,
    image: require("../assets/images/TSBLACKTEE.png"),
    type: "tshirt",
    categoryLabel: "T-Shirt",
    description:
      "T-shirt eksklusif The Strokes dengan desain clean dan bahan tebal.",
    variants: ["M", "L", "XL"],
  },
  {
    id: "205",
    name: "Vinyl Led Zeppelin",
    price: 1500000,
    image: require("../assets/images/LZVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description:
      "Vinyl original Led Zeppelin. Audio jernih, kondisi kolektor.",
  },
  {
    id: "104",
    name: "Deep Purple",
    price: 700000,
    image: require("../assets/images/DPVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description:
      "Album Deep Purple versi vinyl dengan kualitas pressing tinggi.",
  },
  {
    id: "105",
    name: "ACDC White Tee",
    price: 150000,
    image: require("../assets/images/ACDCWHITETEE.png"),
    type: "tshirt",
    categoryLabel: "T-Shirt",
    description:
      "Kaos putih ACDC dengan desain bold, cocok untuk daily outfit.",
    variants: ["S", "M", "L", "XL"],
  },
  {
    id: "106",
    name: "The Rolling Stone Tee",
    price: 250000,
    image: require("../assets/images/TRSBLACKTEE.png"),
    type: "tshirt",
    categoryLabel: "T-Shirt",
    description:
      "T-shirt Rolling Stone dengan bahan premium dan potongan regular fit.",
    variants: ["M", "L", "XL"],
  },
  {
    id: "506",
    name: "EXCLUSIVE POSTER METAL CHARITY SHOW 1987",
    price: 450000,
    image: require("../assets/images/POSTERMD.png"),
    type: "accessories",
    categoryLabel: "Accessories",
    description:
      "Poster konser Metal Charity Show 1987. Cocok untuk koleksi atau dekorasi.",
  },
  {
    id: "109",
    name: "The Smashing Pumpkins Tee",
    price: 150000,
    image: require("../assets/images/TSPWHITETEE.png"),
    type: "tshirt",
    categoryLabel: "T-Shirt",
    description:
      "Kaos The Smashing Pumpkins dengan bahan ringan dan adem.",
    variants: ["S", "M", "L"],
  },
  {
    id: "110",
    name: "Queen Black Tee",
    price: 250000,
    image: require("../assets/images/QUEENBLACKTEE.png"),
    type: "tshirt",
    categoryLabel: "T-Shirt",
    description:
      "T-shirt Queen hitam dengan desain klasik dan material premium.",
    variants: ["M", "L", "XL"],
  },
  {
    id: "111",
    name: "Jimi Hendrix Tee",
    price: 300000,
    image: require("../assets/images/JHBLACKTEE.png"),
    type: "tshirt",
    categoryLabel: "T-Shirt",
    description: "Kaos Jimi Hendrix dengan artwork ikonik.",
    variants: ["M", "L", "XL"],
  },
  {
    id: "108",
    name: "Vinyl Black Sabbath",
    price: 1000000,
    image: require("../assets/images/SABBATH.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description:
      "Vinyl Black Sabbath untuk penggemar heavy metal klasik.",
  },
  {
    id: "207",
    name: "Ramones Limited Vinyl",
    price: 1200000,
    image: require("../assets/images/RAMONSVINYL.png"),
    type: "vinyl",
    categoryLabel: "Limited Vinyl",
    description:
      "Vinyl Ramones edisi terbatas, langka dan bernilai kolektor.",
  },
];

/* ================= NEW VINYL ================= */
export const newVinyl: Product[] = [
  {
    id: "201",
    name: "DEEP PURPLE",
    price: 700000,
    image: require("../assets/images/DPVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl Deep Purple versi terbaru.",
  },
  {
    id: "202",
    name: "IGGY POP",
    price: 700000,
    image: require("../assets/images/IPVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl Iggy Pop dengan karakter punk rock.",
  },
  {
    id: "203",
    name: "MY CHEMICAL ROMANCE",
    price: 700000,
    image: require("../assets/images/MCRVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl My Chemical Romance untuk kolektor emo rock.",
  },
  {
    id: "204",
    name: "ROLLING STONES",
    price: 900000,
    image: require("../assets/images/RLVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl Rolling Stones klasik.",
  },
  {
    id: "205",
    name: "LED ZEPPELIN",
    price: 1500000,
    image: require("../assets/images/LZVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl Led Zeppelin original pressing.",
  },
  {
    id: "206",
    name: "IRON MAIDEN",
    price: 600000,
    image: require("../assets/images/IMVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl Iron Maiden dengan sound powerful.",
  },
  {
    id: "207",
    name: "RAMONES",
    price: 1200000,
    image: require("../assets/images/RAMONSVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl Ramones edisi kolektor.",
  },
  {
    id: "208",
    name: "BLACK SABBATH",
    price: 1000000,
    image: require("../assets/images/SABBATH.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl Black Sabbath original.",
  },
  {
    id: "209",
    name: "RED HOT CHILI PEPPERS",
    price: 1500000,
    image: require("../assets/images/RHCPVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl RHCP berkualitas tinggi.",
  },
  {
    id: "210",
    name: "VAN HALEN",
    price: 1500000,
    image: require("../assets/images/VHVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl Van Halen klasik.",
  },
  {
    id: "211",
    name: "THE SMITHS",
    price: 1200000,
    image: require("../assets/images/TSVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl The Smiths original.",
  },
  {
    id: "212",
    name: "SEX PISTOLS",
    price: 1000000,
    image: require("../assets/images/SPVINYL.png"),
    type: "vinyl",
    categoryLabel: "Vinyl Record",
    description: "Vinyl Sex Pistols ikonik.",
  },
];

/* ================= ON SALE ================= */
export const onSale: Product[] = [
  {
    id: "301",
    name: "Deep Purple Vinyl",
    price: 700000,
    image: require("../assets/images/DPVINYL.png"),
    type: "vinyl",
    categoryLabel: "Sale Vinyl",
    description: "Vinyl Deep Purple harga promo.",
  },
  {
    id: "103",
    name: "Led Zeppelin Tee",
    price: 500000,
    image: require("../assets/images/LZBLACKTEE.png"),
    type: "tshirt",
    categoryLabel: "Sale T-Shirt",
    description: "Kaos Led Zeppelin edisi sale.",
    variants: ["M", "L", "XL"],
  },
  {
    id: "111-sale",
    name: "Kiss Vintage Tee",
    price: 700000,
    image: require("../assets/images/KISSTOURTEE.png"),
    type: "tshirt",
    categoryLabel: "Sale T-Shirt",
    description: "Kaos Kiss vintage langka.",
    variants: ["M", "L"],
  },
  {
    id: "213",
    name: "Pink Floyd Exclusive Vinyl",
    price: 10000000,
    image: require("../assets/images/PFVINYL.png"),
    type: "vinyl",
    categoryLabel: "Exclusive Vinyl",
    description: "Vinyl Pink Floyd super langka.",
  },
];

/* ================= ALL PRODUCTS ================= */
export const allProducts: Product[] = [
  ...featured,
  ...newVinyl,
  ...onSale,
];
