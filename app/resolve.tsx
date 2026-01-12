import { Redirect, useLocalSearchParams } from "expo-router";
import { allProducts, type Product } from "./dataproduk";

export default function Resolve() {
  const params = useLocalSearchParams();

  // 🔥 NORMALISASI ID (INI KUNCI UTAMA)
  const id =
    typeof params.id === "string"
      ? params.id
      : Array.isArray(params.id)
      ? params.id[0]
      : undefined;

  if (!id) {
    console.log("ID KOSONG");
    return <Redirect href="/" />;
  }

  console.log("DEEPLINK ID:", id);
  console.log(
    "ALL IDS:",
    allProducts.map(p => p.id)
  );

  const product = allProducts.find(
    (p: Product) => p.id === id
  );

  if (!product) {
    console.log("PRODUCT NOT FOUND FOR ID:", id);
    return <Redirect href="/explore" />;
  }

  return <Redirect href={`/produk/${id}`} />;
}
