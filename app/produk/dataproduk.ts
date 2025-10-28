// app/produk/dataproduk.ts
// ============================
// 🎸 Data Produk Lengkap Mallorcastudios
// ============================

export interface Product {
  id: string;
  name: string;
  price: number;
  image: any;
  type: string;
  stock?: number;
  variant?: string;
  estimatedDelivery?: string;
}

// ============================
// 🎯 FEATURED PRODUCTS
// ============================
export const featured: Product[] = [
  {
    id: "901",
    name: "Stevie Ray Vaughan Black Tee",
    price: 1550000,
    image: require("../../assets/images/SRVBLACKTEE.png"),
    type: "tshirt",
    stock: 10,
    variant: "Oversized Fit",
    estimatedDelivery: "2–4 hari kerja",
  },
  {
    id: "902",
    name: "The Strokes Black Tee",
    price: 250000,
    image: require("../../assets/images/TSBLACKTEE.png"),
    type: "tshirt",
    stock: 7,
    variant: "Regular Fit",
    estimatedDelivery: "2–3 hari kerja",
  },
  {
    id: "903",
    name: "Led Zeppelin Vinyl",
    price: 1200000,
    image: require("../../assets/images/LZVINYL.png"),
    type: "vinyl",
    stock: 4,
    variant: "Limited Edition",
    estimatedDelivery: "3–5 hari kerja",
  },
  {
    id: "904",
    name: "Deep Purple Vinyl",
    price: 700000,
    image: require("../../assets/images/DPVINYL.png"),
    type: "vinyl",
    stock: 5,
    variant: "Remastered Version",
    estimatedDelivery: "3–5 hari kerja",
  },
  {
    id: "905",
    name: "AC/DC White Tee",
    price: 150000,
    image: require("../../assets/images/ACDCWHITETEE.png"),
    type: "tshirt",
    stock: 8,
    variant: "Regular Fit",
    estimatedDelivery: "2–3 hari kerja",
  },
  {
    id: "906",
    name: "The Rolling Stones Tee",
    price: 250000,
    image: require("../../assets/images/TRSBLACKTEE.png"),
    type: "tshirt",
    stock: 6,
    variant: "Vintage Wash",
    estimatedDelivery: "2–4 hari kerja",
  },
  {
    id: "907",
    name: "Tour Poster Limited",
    price: 120000,
    image: require("../../assets/images/Merch3.png"),
    type: "accessories",
    stock: 15,
    variant: "A3 Print",
    estimatedDelivery: "2–3 hari kerja",
  },
  {
    id: "908",
    name: "Pink Floyd Exclusive Vinyl",
    price: 1000000,
    image: require("../../assets/images/PFVINYL.png"),
    type: "vinyl",
    stock: 3,
    variant: "Collector’s Edition",
    estimatedDelivery: "4–6 hari kerja",
  },
  {
    id: "909",
    name: "The Smashing Pumpkins Tee",
    price: 150000,
    image: require("../../assets/images/TSPWHITETEE.png"),
    type: "tshirt",
    stock: 12,
    variant: "Oversized Fit",
    estimatedDelivery: "2–3 hari kerja",
  },
  {
    id: "910",
    name: "Queen Black Tee",
    price: 250000,
    image: require("../../assets/images/QUEENBLACKTEE.png"),
    type: "tshirt",
    stock: 9,
    variant: "Vintage Fit",
    estimatedDelivery: "2–3 hari kerja",
  },
  {
    id: "911",
    name: "Ramones Limited Vinyl",
    price: 1200000,
    image: require("../../assets/images/RAMONSVINYL.png"),
    type: "vinyl",
    stock: 2,
    variant: "Limited Pressing",
    estimatedDelivery: "3–5 hari kerja",
  },
  {
    id: "912",
    name: "Jimi Hendrix Black Tee",
    price: 300000,
    image: require("../../assets/images/JHBLACKTEE.png"),
    type: "tshirt",
    stock: 10,
    variant: "Oversized Fit",
    estimatedDelivery: "2–4 hari kerja",
  },
];

// ============================
// 💸 ON SALE PRODUCTS
// ============================
export const onSale: Product[] = [
  {
    id: "1001",
    name: "Led Zeppelin Tee",
    price: 120000,
    image: require("../../assets/images/LZBLACKTEE.png"),
    type: "tshirt",
    stock: 7,
    variant: "Regular Fit",
    estimatedDelivery: "2–3 hari kerja",
  },
  {
    id: "1002",
    name: "Stevie Ray Vaughan Tee",
    price: 130000,
    image: require("../../assets/images/SRVBLACKTEE.png"),
    type: "tshirt",
    stock: 8,
    variant: "Regular Fit",
    estimatedDelivery: "2–3 hari kerja",
  },
  {
    id: "1003",
    name: "Deep Purple Vinyl",
    price: 700000,
    image: require("../../assets/images/DPVINYL.png"),
    type: "vinyl",
    stock: 5,
    variant: "Remastered",
    estimatedDelivery: "3–5 hari kerja",
  },
  {
    id: "1004",
    name: "Pink Floyd Exclusive Vinyl",
    price: 950000,
    image: require("../../assets/images/PFVINYL.png"),
    type: "vinyl",
    stock: 3,
    variant: "Collector’s Edition",
    estimatedDelivery: "4–6 hari kerja",
  },
  {
    id: "1005",
    name: "Sex Pistols Vinyl",
    price: 1000000,
    image: require("../../assets/images/SPVINYL.png"),
    type: "vinyl",
    stock: 6,
    variant: "Original Press",
    estimatedDelivery: "3–5 hari kerja",
  },
  {
    id: "1006",
    name: "Iron Maiden Vinyl",
    price: 600000,
    image: require("../../assets/images/IMVINYL.png"),
    type: "vinyl",
    stock: 8,
    variant: "Live Edition",
    estimatedDelivery: "3–5 hari kerja",
  },
  {
    id: "1007",
    name: "Ramones Vinyl",
    price: 1100000,
    image: require("../../assets/images/RAMONSVINYL.png"),
    type: "vinyl",
    stock: 5,
    variant: "Limited Edition",
    estimatedDelivery: "3–5 hari kerja",
  },
  {
    id: "1008",
    name: "Black Sabbath Vinyl",
    price: 1000000,
    image: require("../../assets/images/SABBATH.png"),
    type: "vinyl",
    stock: 4,
    variant: "Deluxe Reissue",
    estimatedDelivery: "3–5 hari kerja",
  },
  {
    id: "1009",
    name: "Red Hot Chili Peppers Vinyl",
    price: 1500000,
    image: require("../../assets/images/RHCPVINYL.png"),
    type: "vinyl",
    stock: 2,
    variant: "Collector’s Box",
    estimatedDelivery: "4–6 hari kerja",
  },
  {
    id: "1010",
    name: "Van Halen Vinyl",
    price: 1500000,
    image: require("../../assets/images/VHVINYL.png"),
    type: "vinyl",
    stock: 3,
    variant: "Original Press",
    estimatedDelivery: "3–5 hari kerja",
  },
  {
    id: "1011",
    name: "The Smiths Vinyl",
    price: 1200000,
    image: require("../../assets/images/TSVINYL.png"),
    type: "vinyl",
    stock: 6,
    variant: "Limited Remaster",
    estimatedDelivery: "3–5 hari kerja",
  },
];

// ============================
// 🧩 IMPORT DATA TAMBAHAN (opsional)
// ============================
// Pastikan semua file berikut berisi array, bukan komponen React.
import vinylsData from "./produkdetailvinyl";
import hoodiesData from "./produkdetailhoodie";
import accessoriesData from "./produkdetailacsecories";
import eventsData from "./produkdetailevent";
import bandsData from "./produkdetail";

// ============================
// 🧩 GABUNG SEMUA PRODUK
// ============================
export const allProducts: Product[] = [
  ...featured,
  ...onSale,
  ...(Array.isArray(vinylsData) ? vinylsData : []),
  ...(Array.isArray(hoodiesData) ? hoodiesData : []),
  ...(Array.isArray(accessoriesData) ? accessoriesData : []),
  ...(Array.isArray(eventsData) ? eventsData : []),
  ...(Array.isArray(bandsData) ? bandsData : []),
];
