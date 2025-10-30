// app/produk/dataproduk.ts

// Data Featured Products
export const featured = [
  { id: "101", name: "Stevie Ray Vaughan Black Tee", price: 150000, image: require("../../assets/images/SRVBLACKTEE.png"), type: "tshirt" },
  { id: "102", name: "The Strokes Black Tee", price: 250000, image: require("../../assets/images/TSBLACKTEE.png"), type: "tshirt" },
  { id: "205", name: "Vinyl Led Zeppelin", price: 1500000, image: require("../../assets/images/LZVINYL.png"), type: "vinyl" },
  { id: "104", name: "Deep Purple", price: 700000, image: require("../../assets/images/DPVINYL.png"), type: "vinyl" },
  { id: "105", name: "ACDC White Tee", price: 150000, image: require("../../assets/images/ACDCWHITETEE.png"), type: "tshirt" },
  { id: "106", name: "The Rolling Stone Tee", price: 250000, image: require("../../assets/images/TRSBLACKTEE.png"), type: "tshirt" },
  { id: "506", name: "EXCLUSIVE POSTER METAL CHARITY SHOW 1987", price: 120000, image: require("../../assets/images/POSTERMD.png"), type: "accessories" },
  { id: "109", name: "The Smashing Pumpkins Tee", price: 150000, image: require("../../assets/images/TSPWHITETEE.png"), type: "tshirt" },
  { id: "110", name: "Queen Black Tee", price: 250000, image: require("../../assets/images/QUEENBLACKTEE.png"), type: "tshirt" },
  { id: "111", name: "Jimi Hendrix Tee", price: 300000, image: require("../../assets/images/JHBLACKTEE.png"), type: "tshirt" },
  { id: "108", name: "Vinyl Black Sabbath", price: 1000000, image: require("../../assets/images/SABBATH.png"), type: "vinyl" },
  { id: "207", name: "Ramones Limited Vinyl", price: 1200000, image: require("../../assets/images/RAMONSVINYL.png"), type: "vinyl" },
];

// Data Vinyl Baru
export const newVinyl = [
  { id: "201", name: "DEEP PURPLE", price: 700000, image: require("../../assets/images/DPVINYL.png"), type: "vinyl" },
  { id: "202", name: "IGGY POP", price: 700000, image: require("../../assets/images/IPVINYL.png"), type: "vinyl" },
  { id: "203", name: "MY CHEMICAL ROMANCE", price: 700000, image: require("../../assets/images/MCRVINYL.png"), type: "vinyl" },
  { id: "204", name: "ROLLING STONES", price: 900000, image: require("../../assets/images/RLVINYL.png"), type: "vinyl" },
  { id: "205", name: "LED ZEPPELIN", price: 1500000, image: require("../../assets/images/LZVINYL.png"), type: "vinyl" },
  { id: "206", name: "IRON MAIDEN", price: 600000, image: require("../../assets/images/IMVINYL.png"), type: "vinyl" },
  { id: "207", name: "RAMONES", price: 1200000, image: require("../../assets/images/RAMONSVINYL.png"), type: "vinyl" },
  { id: "208", name: "BLACK SABBATH", price: 1000000, image: require("../../assets/images/SABBATH.png"), type: "vinyl" },
  { id: "209", name: "RED HOT CHILI PEPPERS", price: 1500000, image: require("../../assets/images/RHCPVINYL.png"), type: "vinyl" },
  { id: "210", name: "VAN HALEN", price: 1500000, image: require("../../assets/images/VHVINYL.png"), type: "vinyl" },
  { id: "211", name: "THE SMITHS", price: 1200000, image: require("../../assets/images/TSVINYL.png"), type: "vinyl" },
  { id: "212", name: "SEX PISTOLS", price: 1000000, image: require("../../assets/images/SPVINYL.png"), type: "vinyl" },
];

// Data Produk Diskon
export const onSale = [
  { id: "301", name: "Deep Purple Vinyl", price: 700000, image: require("../../assets/images/DPVINYL.png"), type: "vinyl" },
  { id: "103", name: "Led Zeppelin Tee", price: 500000, image: require("../../assets/images/LZBLACKTEE.png"), type: "tshirt" },
  { id: "111", name: "Kiss Vintage Tee", price: 700000, image: require("../../assets/images/KISSTOURTEE.png"), type: "tshirt" },
  { id: "213", name: "Pink Floyd Exclusive Vinyl", price: 10000000, image: require("../../assets/images/PFVINYL.png"), type: "vinyl" },
  { id: "212", name: "Sex Pistols Vinyl", price: 1000000, image: require("../../assets/images/SPVINYL.png"), type: "vinyl" },
  { id: "206", name: "Iron Maiden Vinyl", price: 600000, image: require("../../assets/images/IMVINYL.png"), type: "vinyl" },
  { id: "207", name: "Ramones Vinyl", price: 1200000, image: require("../../assets/images/RAMONSVINYL.png"), type: "vinyl" },
  { id: "208", name: "Black Sabbath Vinyl", price: 1000000, image: require("../../assets/images/SABBATH.png"), type: "vinyl" },
  { id: "209", name: "Red Hot Chili Peppers Vinyl", price: 1500000, image: require("../../assets/images/RHCPVINYL.png"), type: "vinyl" },
  { id: "210", name: "Van Halen Vinyl", price: 1500000, image: require("../../assets/images/VHVINYL.png"), type: "vinyl" },
  { id: "211", name: "The Smiths Vinyl", price: 1200000, image: require("../../assets/images/TSVINYL.png"), type: "vinyl" },
];

// Gabungan semua produk
export const allProducts = [...featured, ...newVinyl, ...onSale];
