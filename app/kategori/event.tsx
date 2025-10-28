import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
const events = [
  { id: "501", name: "EXCLUSIVE POSTER ROCK FEST 1990", price: 500000, quantity: 25, image: require("../../assets/images/POSTERAS.png"), description: "Sebuah artefak visual dari Rock Fest 1990, di mana distorsi gitar dan sorakan massa berpadu dalam satu malam yang tak terlupakan. Poster ini menangkap semangat pemberontakan dan euforia era rock klasik, cocok untuk kolektor yang ingin menyimpan denyut sejarah musik." },
  { id: "502", name: "EXCLUSIVE POSTER SUMMER JAM 1980", price: 400000, quantity: 25, image: require("../../assets/images/POSTERBS.png"), description: "Dengan warna-warna hangat dan desain vintage, poster Summer Jam 1980 membawa kita kembali ke festival musim panas yang dipenuhi funk, soul, dan kebebasan. Sebuah memorabilia dari era di mana musik adalah pelarian dan perayaan hidup." },
  { id: "503", name: "EXCLUSIVE POSTER HOTEL CALIFORNIA TOUR 1987", price: 350000, quantity: 25, image: require("../../assets/images/POSTEREAGLES.png"), description: "Menampilkan visual ikonik dari tur Hotel California, poster ini adalah penghormatan bagi The Eagles dan lirik-lirik yang membentuk generasi. Cocok untuk penggemar yang ingin merasakan kembali misteri dan melankolia dari lagu legendaris itu." },
  { id: "504", name: "EXCLUSIVE POSTER CLASSIC ROCK LIVE 1986", price: 300000, quantity: 25, image: require("../../assets/images/POSTERJH.png"), description: "Retro, autentik, dan penuh energi—poster ini menangkap atmosfer panggung Classic Rock Live 1986. Dari riff gitar yang membakar hingga crowd yang bergoyang, ini adalah potret malam di mana rock menjadi ritual." },
  { id: "505", name: "EXCLUSIVE POSTER ACOUSTIC EVENING 1986", price: 250000, quantity: 25, image: require("../../assets/images/POSTERLZ.png"), description: "Dalam nuansa senja dan lampu temaram, Acoustic Evening 1986 menghadirkan keintiman musik tanpa distorsi. Poster ini adalah simbol ketenangan dan kedalaman, cocok untuk mereka yang menghargai keindahan dalam kesederhanaan." },
  { id: "506", name: "EXCLUSIVE POSTER METAL CHARITY SHOW 1987", price: 450000, quantity: 25, image: require("../../assets/images/POSTERMD.png"), description: "Sebuah malam amal yang dibalut dengan dentuman drum dan scream vokal—poster ini adalah bukti bahwa metal bisa mengguncang sekaligus menyentuh hati. Koleksi langka untuk penggemar genre yang tak kenal kompromi." },
  { id: "507", name: "EXCLUSIVE POSTER NEW YEAR 1980", price: 400000, quantity: 25, image: require("../../assets/images/POSTERML.png"), description: "Tahun baru, semangat baru. Poster ini menangkap euforia malam pergantian tahun 1980 dengan nuansa disko, glam, dan harapan. Cocok untuk mereka yang ingin mengenang era di mana musik adalah janji masa depan." },
  { id: "508", name: "EXCLUSIVE POSTER METAL NIGHT 1987", price: 350000, quantity: 25, image: require("../../assets/images/POSTERTD.png"), description: "Gelap, intens, dan penuh energi—Metal Night 1987 adalah malam di mana panggung menjadi medan perang riff dan growl. Poster ini adalah simbol kekuatan dan solidaritas komunitas metal sejati." },
  { id: "509", name: "EXCLUSIVE POSTER AMERICAN EXPERIENCE LIVE 1986", price: 300000, quantity: 25, image: require("../../assets/images/POSTERTRS.png"), description: "Sebuah malam yang merayakan keragaman musik Amerika, dari blues hingga rock. Poster ini membawa nuansa patriotik dan musikal yang menyatu dalam satu panggung megah. Cocok untuk kolektor yang mencari makna di balik melodi." },
  { id: "5010", name: "EXCLUSIVE POSTER ACDC EVENING 1986", price: 250000, quantity: 25, image: require("../../assets/images/POSTERACDC.png"), description: "Dengan petir dan api sebagai latar, poster ACDC Evening 1986 adalah penghormatan bagi band yang mengubah panggung menjadi medan listrik. Edisi langka ini cocok untuk kolektor yang ingin menyimpan semangat 'High Voltage'." },
];


export default function EventsCategory() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Events</Text>
      <FlatList
        data={events}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/produk/produkdetailevent?id=${item.id}`)}
          >
              <Image source={item.image} style={styles.image} />
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.price}>Rp {item.price.toLocaleString("id-ID")}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          );
        }
        
        const styles = StyleSheet.create({
          container: { flex: 1, backgroundColor: "#fff", padding: 10 },
          title: { fontSize: 22, fontWeight: "bold", marginVertical: 10 },
          card: {
            flex: 1,
            margin: 8,
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 10,
            padding: 10,
            alignItems: "center",
            backgroundColor: "#fafafa",
          },
          image: { width: 130, height: 130, resizeMode: "contain" },
          name: { fontSize: 14, fontWeight: "600", textAlign: "center", marginTop: 8 },
          price: { fontSize: 13, color: "#E91E63", marginTop: 4 },
          // ✅ Tambahkan ini
          quantity: { fontSize: 12, color: "#555", marginTop: 2 },
        });
