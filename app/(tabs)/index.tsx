import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// 🧩 DATA
const categories = [
  { id: "1", name: "T-Shirts", image: require("../../assets/images/Merch1.png") },
  { id: "2", name: "Hoodies", image: require("../../assets/images/BOWIE.png") },
  { id: "3", name: "Accessories", image: require("../../assets/images/Merch3.png") },
  { id: "4", name: "Vinyl & CDs", image: require("../../assets/images/ACDC.png") },
  { id: "5", name: "Events", image: require("../../assets/images/Merch5.png") },
  { id: "6", name: "Band", image: require("../../assets/images/PJLOGO.png") },
];

const featured = [
  { id: "101", name: "Stevie Ray Vaughan Black Tee", price: 150000, image: require("../../assets/images/SRVBLACKTEE.png"), type: "tshirt" },
  { id: "102", name: "The Strokes Black Tee", price: 250000, image: require("../../assets/images/TSBLACKTEE.png"), type: "tshirt" },
  { id: "205", name: "Vinyl Led Zeppelin", price: 1500000, image: require("../../assets/images/LZVINYL.png"), type: "vinyl" },
  { id: "104", name: "Deep Purple", price: 700000, image: require("../../assets/images/DPVINYL.png"), type: "vinyl" },
  { id: "105", name: "ACDC White Tee", price: 150000, image: require("../../assets/images/ACDCWHITETEE.png"), type: "tshirt" },
  { id: "106", name: "The Rolling Stone Tee", price: 250000, image: require("../../assets/images/TRSBLACKTEE.png"), type: "tshirt" },
  { id: "506", name: "EXCLUSIVE POSTER METAL CHARITY SHOW 1987", price: 120000, image: require("../../assets/images/POSTERMD.png"), type: "accessories" }, // ✅ typo fixed
  { id: "109", name: "The Smashing Pumpkins Tee", price: 150000, image: require("../../assets/images/TSPWHITETEE.png"), type: "tshirt" },
  { id: "110", name: "Queen Black Tee", price: 250000, image: require("../../assets/images/QUEENBLACKTEE.png"), type: "tshirt" },
  { id: "111", name: "Jimi Hendrix Tee", price: 300000, image: require("../../assets/images/JHBLACKTEE.png"), type: "tshirt" }, // ✅ id unique
  { id: "108", name: "Vinyl Black Sabbath", price: 1000000, image: require("../../assets/images/SABBATH.png"), type: "vinyl" },
  { id: "207", name: "Ramones Limited Vinyl", price: 1200000, image: require("../../assets/images/RAMONSVINYL.png"), type: "vinyl" },
];

const newVinyl = [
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

const onSale = [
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

const artists = [
  { id: "a1", name: "Black Sabbath", image: require("../../assets/images/SABBATHLOGO.png") },
  { id: "a2", name: "Linkin Park", image: require("../../assets/images/LPLOGO.png") },
  { id: "a3", name: "Radiohead", image: require("../../assets/images/RHLOGO.png") },
  { id: "a4", name: "Pearl Jam", image: require("../../assets/images/PJLOGO.png") },
  { id: "a5", name: "Rage Against The Machine", image: require("../../assets/images/RATMLOGO.png") },
  { id: "a6", name: "Alice In Chains", image: require("../../assets/images/AICLOGO.png") },
  { id: "a7", name: "Sukses Lancar Rejeki", image: require("../../assets/images/SLRLOGO.png") },
  { id: "a8", name: "The Black Crowes", image: require("../../assets/images/TBCLOGO.png") },
  { id: "a9", name: "Slank", image: require("../../assets/images/SLANKLOGO.png") },
  { id: "a10", name: "The Flowers", image: require("../../assets/images/TFLOGO.png") },
  { id: "a11", name: "The Sigit", image: require("../../assets/images/THESIGITLOGO.png") },
  { id: "a12", name: "Gledeg", image: require("../../assets/images/GLEDEGLOGO.png") },
];

export default function HomeScreen() {
  const router = useRouter();

  // 🧭 CATEGORY NAVIGATION
  const handleCategoryPress = (categoryName: string) => {
    switch (categoryName) {
      case "T-Shirts":
        router.push("../kategori/tshirt");
        break;
      case "Hoodies":
        router.push("../kategori/hoodie");
        break;
      case "Accessories":
        router.push("../kategori/acsecories"); // ✅ matches your folder name
        break;
      case "Vinyl & CDs":
        router.push("../kategori/vinyl");
        break;
      case "Events":
        router.push("../kategori/event");
        break;
      case "Band":
        router.push("../kategori/band");
        break;
    }
  };

  // 🧭 PRODUCT NAVIGATION
  const handleProductPress = (item: any) => {
    switch (item.type) {
      case "tshirt":
        router.push(`../produk/produkdetail?id=${item.id}`);
        break;
      case "hoodie":
        router.push(`../produk/produkdetailhoodie?id=${item.id}`);
        break;
      case "accessories": // ✅ fixed typo
        router.push(`../produk/produkdetailacsecories?id=${item.id}`);
        break;
      case "vinyl":
        router.push(`../produk/produkdetailvinyl?id=${item.id}`);
        break;
      case "event":
        router.push(`../produk/produkdetailevent?id=${item.id}`);
        break;
      default:
        router.push(`../produk/produkdetail?id=${item.id}`);
    }
  };

  // 🧱 SECTION RENDERER
  const renderSection = (title: string, data: any[]) => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <FlatList
  data={data}
  horizontal
  keyExtractor={(item) => item.id}
  showsHorizontalScrollIndicator={false}
  nestedScrollEnabled={true} // ✅ penting untuk Android
  scrollEnabled={true}       // optional tapi aman
  renderItem={({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => handleProductPress(item)}>
      <Image source={item.image} style={styles.cardImage} />
      <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
      {item.price && <Text style={styles.cardPrice}>Rp {item.price.toLocaleString()}</Text>}
    </TouchableOpacity>
  )}
  contentContainerStyle={{ paddingHorizontal: 16 }}
/>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <ImageBackground
        source={require("../../assets/images/Merch1.png")}
        style={styles.hero}
        imageStyle={{ opacity: 0.4 }}
      >
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>Shop Authentic Music Merch</Text>
          <Text style={styles.heroSubtitle}>From your favorite artists & bands</Text>
          <TouchableOpacity
            style={styles.heroButton}
            onPress={() => router.push("../explore")}
          >
            <Text style={styles.heroButtonText}>Shop Now</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      <Text style={styles.sectionTitle}>Shop by Category</Text>
      <View style={styles.categoryGrid}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.categoryItem}
            onPress={() => handleCategoryPress(item.name)}
          >
            <Image source={item.image} style={styles.categoryImage} />
            <Text style={styles.categoryName}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {renderSection("Top Selling", featured)}
      {renderSection("New Vinyl", newVinyl)}
      {renderSection("On Sale", onSale)}
      {renderSection("Recommended Artists", artists)}

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 RocknRoll Merch Store</Text>
        <Text style={styles.footerSub}>Always Official. Always Authentic.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  hero: { height: 250, justifyContent: "center", alignItems: "center" },
  heroOverlay: { backgroundColor: "rgba(0,0,0,0.4)", padding: 20, borderRadius: 12 },
  heroTitle: { fontSize: 26, color: "#fff", fontWeight: "bold", textAlign: "center" },
  heroSubtitle: { fontSize: 15, color: "#f2f2f2", textAlign: "center", marginTop: 6 },
  heroButton: {
    backgroundColor: "#2b29a6ff",
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: "center",
  },
  heroButtonText: { color: "#fff", fontWeight: "bold" },
  section: { marginTop: 25 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    color: "#2b29a6ff",
    marginHorizontal: 16,
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    padding: 10,
    width: 140,
    marginRight: 14,
    alignItems: "center",
  },
  cardImage: { width: 120, height: 120, borderRadius: 8 },
  cardName: { marginTop: 6, fontSize: 13, fontWeight: "600", color: "#333" },
  cardPrice: { fontSize: 12, fontWeight: "bold", color: "#E91E63", marginTop: 2 },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginHorizontal: 16,
  },
  categoryItem: {
    width: "47%",
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    marginBottom: 14,
  },
  categoryImage: { width: 100, height: 100, borderRadius: 8, marginBottom: 8 },
  categoryName: { fontWeight: "600", color: "#333" },
  footer: {
    marginTop: 30,
    padding: 20,
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  footerText: { fontSize: 13, fontWeight: "600", color: "#444" },
  footerSub: { fontSize: 12, color: "#777", marginTop: 4 },
});
