import { getImageUrl } from "@/lib/utils/image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import { supabase } from "../supabaseClient";
import { useCartStore } from "../useCartstore";

const COLORS = ["Black", "Blue", "White", "Red"];
const SIZES = ["S", "M", "L", "XL", "2XL"];
const NO_VARIANT_CATEGORIES = ["vinyl", "event"];

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const addToCart = useCartStore((s) => s.addToCart);

  const fetched = useRef(false);

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // ⬇⬇⬇ PENTING: TIDAK PAKAI NULL ⬇⬇⬇
  const [size, setSize] = useState<string | undefined>(undefined);
  const [color, setColor] = useState<string | undefined>(undefined);

  // ================= FETCH =================
  useEffect(() => {
    if (!id || fetched.current) return;

    const productId = Number(id);
    if (isNaN(productId)) {
      setLoading(false);
      return;
    }

    fetched.current = true;

    supabase
      .from("Categories")
      .select("*")
      .eq("id", productId)
      .single()
      .then(({ data }) => {
        setProduct(data ?? null);
        setLoading(false);
      });
  }, [id]);

  // ================= GUARD =================
  if (!id) {
    return (
      <View style={styles.center}>
        <Text>Menunggu parameter ID...</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!product) {
    return <Text style={{ padding: 20 }}>Produk tidak ditemukan</Text>;
  }

  // ================= INI KUNCI SEMUANYA =================
  const hasVariant =
    !NO_VARIANT_CATEGORIES.includes(
      product.Categori?.toLowerCase()
    );

  // ================= ADD TO CART =================
  const handleAddToCart = () => {
    if (hasVariant && (!size || !color)) {
      Toast.show({
        type: "error",
        text1: "Pilih size dan warna dulu",
      });
      return;
    }

    addToCart({
      id: hasVariant
        ? `${product.id}-${size}-${color}`
        : `${product.id}`,
      name: product.name,
      price: product.price,
      image: getImageUrl(product.image),
      quantity: 1,
      stock: product.stock ?? 99,
      size: hasVariant ? size : undefined,
      warna: hasVariant ? color : undefined,
      type: product.Categori,
    });

    // ✅ NOTIF SUKSES MASUK CART
  Toast.show({
    type: "success",
    text1: "Masuk Keranjang 🛒",
    text2: `${product.name} berhasil ditambahkan`,
    position: "bottom",
  });

    router.push("/cart");
  };

  // ================= UI =================
  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: getImageUrl(product.image) }}
        style={styles.image}
      />

      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>
        Rp {product.price.toLocaleString("id-ID")}
      </Text>

      {hasVariant && (
        <>
          <Text style={styles.title}>Color</Text>
          <View style={styles.row}>
            {COLORS.map((c) => (
              <TouchableOpacity
                key={c}
                style={color === c ? styles.active : styles.box}
                onPress={() => setColor(c)}
              >
                <Text style={{ color: color === c ? "#fff" : "#000" }}>
                  {c}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.title}>Size</Text>
          <View style={styles.row}>
            {SIZES.map((s) => (
              <TouchableOpacity
                key={s}
                style={size === s ? styles.active : styles.box}
                onPress={() => setSize(s)}
              >
                <Text style={{ color: size === s ? "#fff" : "#000" }}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
        <Text style={{ color: "#fff", fontWeight: "600" }}>
          {hasVariant ? "Add To Cart" : "Buy Now"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#fff" },
  image: { width: "100%", height: 260, resizeMode: "contain" },
  name: { fontSize: 22, fontWeight: "700", marginVertical: 10, alignSelf: "center", },
  price: { fontSize: 18, fontWeight: "600", alignSelf: "center", },
  title: { marginTop: 20, fontWeight: "600", alignSelf: "center",},
  row: { flexDirection: "row", gap: 10, marginTop: 10, flexWrap: "wrap" , alignSelf: "center",},
  box: { borderWidth: 1, padding: 10, borderRadius: 8 },
  active: { backgroundColor: "#000", padding: 10, borderRadius: 8 },
  cartBtn: {
    marginTop: 30,
    backgroundColor: "#000",
    padding: 14,
    alignItems: "center",
    borderRadius: 20,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
