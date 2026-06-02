import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { Fragment } from "react";
import { View, Text, StyleSheet, ScrollView, FlatList } from "react-native";
import { bebidas } from "@/src/data/bebidas";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import AntDesign from "@expo/vector-icons/AntDesign";

type BebidaParams = {
  nombre: string;
};

export default function BebidasId() {
  const { nombre } = useLocalSearchParams<BebidaParams>();

  const bebida = bebidas.find((item) => item.id === nombre);

  if (!bebida) {
    return <Text style={styles.error}>Bebida No encontrada</Text>;
  }

  return (
    <Fragment>
      <ScrollView style={styles.container}>
        <Image
          style={styles.imagen}
          source={bebida.imagen}
          contentFit="cover"
          transition={1000}
        />

        <View style={styles.heartContent}>
          <MaterialCommunityIcons name="cards-heart" size={24} color="green" />
        </View>

        <View style={styles.card}>
          <Text style={styles.textMarca}>{bebida.marca}</Text>
          <Text style={styles.textNombre}>{bebida.nombre}</Text>

          <View style={styles.nutriEco}>
            <View style={styles.nutri}>
              <Text style={{ fontSize: 10 }}> NUTRI-SCORE</Text>
              <Text
                style={[
                  styles.item,
                  { backgroundColor: "green", color: "white" },
                ]}
              >
                {bebida.nutriScore}
              </Text>
            </View>

            <View style={styles.nova}>
              <Text style={{ fontSize: 10 }}> NOVA-GRUP </Text>
              <Text
                style={[styles.item, { backgroundColor: "rgb(208, 255, 0)" }]}
              >
                {bebida.novaGruo}
              </Text>
            </View>

            <View style={styles.eco}>
              <Text style={{ fontSize: 10 }}> ECO-SCORE </Text>
              <Text
                style={[
                  styles.itemEco,
                  { backgroundColor: "rgb(50, 248, 11)", color: "white" },
                ]}
              >
                {bebida.ecoScore}
                <MaterialCommunityIcons
                  name="leaf-circle"
                  size={20}
                  color="white"
                />
              </Text>
            </View>
          </View>

          <FlatList
            data={Object.entries(bebida.nutrientes)} //convierte el objeto {} en un array []
            horizontal
            style={{ maxHeight: 250 }}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item) => item[0]}
            renderItem={({ item }) => (
              <View style={styles.flatContainer}>
                <Text style={styles.flatItem}>{item[0]}</Text>
                <Text style={styles.flatItem}>{item[1]}</Text>
              </View>
            )}
          />
        </View>
        <View style={styles.cardIngredientes}>
          <Text style={styles.textNombre}>
            <AntDesign name="bg-colors" size={24} color="green" /> Ingredientes
          </Text>

          <Text style={styles.textMarca}>
            {" "}
            {bebida.ingredientes.join(", ")}
          </Text>
        </View>

        <View style={styles.cardNutrientes}>
          <Text style={{ fontSize: 15, fontWeight: "bold" }}>Valor Nutricional (per 100ml)</Text>

            {Object.entries(bebida.nutrientes).map(([nombre, valor]) => (
              <View key={nombre} >
                <View style={styles.itemNutiente}>
                <Text >{nombre}</Text>

                <Text style={{fontWeight: "bold"}}>{valor}</Text>
                </View>
              </View>
            ))}

        </View>
      </ScrollView>
    </Fragment>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    padding: 10,
  },
  error: {
    color: "red",
    fontSize: 30,
  },

  imagen: {
    width: 300,
    height: 300,
    alignSelf: "center",
    marginBottom: 310,
  },

  heartContent: {
    position: "absolute", //permite mover los componentes por encima de la imagen
    bottom: 830,
    right: 50,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    position: "absolute", //permite mover los componentes por encima de la imagen
    top: 250,
    left: 50,

    height: 350,
    width: 280,
    backgroundColor: "#eceeec",
    borderRadius: 30,
    padding: 20,
    marginBottom: 300,
  },

  textMarca: {
    padding: 5,
  },

  textNombre: {
    fontSize: 30,
  },

  nutri: {
    padding: 10,
    width: 80,
    backgroundColor: "#dce0dc",
    borderRadius: 10,
  },

  eco: {
    padding: 10,
    width: 80,
    backgroundColor: "#dce0dc",
    borderRadius: 10,
  },
  nova: {
    padding: 10,
    width: 80,
    backgroundColor: "#dce0dc",
    borderRadius: 10,
  },
  nutriEco: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    paddingTop: 20,
  },
  item: {
    alignSelf: "center",
    height: 30,
    width: 30,
    fontSize: 20,

    paddingLeft: 10,
    margin: 5,
  },
  itemEco: {
    alignSelf: "center",
    height: 30,
    width: 50,
    fontSize: 20,

    paddingLeft: 10,
    margin: 5,
  },
  flatContainer: {
    flex: 1,
    padding: 10,
  },
  flatItem: {
    backgroundColor: "#1f521f74",
    padding: 5,
  },
  cardIngredientes: {
    padding: 20,
    borderRadius: 30,
    height: 150,
    width: 280,
    marginLeft: 45,
    backgroundColor: "#eceeec",
  },

  cardNutrientes: {
    
    marginTop: 20,
    padding: 20,
    borderRadius: 30,
    height: 300,
    width: 280,
    marginLeft: 45,
    backgroundColor: "#eceeec",
  },
  listNutrientes:{
    flexDirection: "row",
    backgroundColor: "#939793"
  },
  itemNutiente:{
    flexDirection:"row",
    justifyContent: "space-between",
    padding:10,
  }
});
