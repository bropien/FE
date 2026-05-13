import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import axios from "axios";
import MainLayout from "../components/MainLayout";

const BASE_URL_CREATE = "http://10.1.11.239:8080/api/building/create";
const BASE_URL_DELETE = "http://10.1.11.239:8080/api/building/delete";

export default function DetailScreen({ navigation, route }) {
  const { item } = route.params || {}; // data dari Home
  const isDeleteMode = !!item; // true kalau ada data

  const [buildingName, setBuildingName] = useState(item?.buildingName || "");
  const [buildingType, setBuildingType] = useState(item?.buildingType?.toString() || "");
  const [location, setLocation] = useState(item?.location || "");
  const [buildingArea, setBuildingArea] = useState(item?.buildingArea?.toString() || "");
  const [price, setPrice] = useState(item?.price?.toString() || "");

  useEffect(() => {
    if (!isDeleteMode && buildingType && buildingArea) {
      const typeNum = parseInt(buildingType);
      const areaNum = parseFloat(buildingArea);

      const calculatedPrice = areaNum * typeNum * 1000;
      setPrice(calculatedPrice.toString());
    }
  }, [buildingType, buildingArea]);

  const handleCreate = async () => {
    try {
      const payload = {
        buildingName,
        buildingType: parseInt(buildingType),
        location,
        buildingArea: parseFloat(buildingArea),
        price: parseFloat(price)
      };

      await axios.post(BASE_URL_CREATE, payload);
      Alert.alert("Success", "Data berhasil ditambahkan!");
      navigation.navigate("Home");
    } catch (err) {
      Alert.alert("Error", "Gagal menambahkan data");
    }
  };

  const handleDelete = async () => {
    try {
      if (!item || !item.idBuilding) {
        Alert.alert("Error", "ID Building tidak ditemukan");
        return;
      }

      await axios.delete(`${BASE_URL_DELETE}/${item.idBuilding}`);
      Alert.alert("Deleted", "Data berhasil dihapus!");
      navigation.navigate("Home");
    } catch (err) {
      Alert.alert("Error", "Gagal menghapus data");
    }
  };

  return (
    <MainLayout title="Detail" navigation={navigation}>
      <View style={styles.form}>
        <Text>Building Name</Text>
        <TextInput
          style={styles.input}
          value={buildingName}
          onChangeText={setBuildingName}
          editable={!isDeleteMode}
        />

        <Text>Building Type (angka)</Text>
        <TextInput
          style={styles.input}
          value={buildingType}
          onChangeText={setBuildingType}
          keyboardType="numeric"
          editable={!isDeleteMode}
        />

        <Text>Location</Text>
        <TextInput
          style={styles.input}
          value={location}
          onChangeText={setLocation}
          editable={!isDeleteMode}
        />

        <Text>Building Area</Text>
        <TextInput
          style={styles.input}
          value={buildingArea}
          onChangeText={setBuildingArea}
          keyboardType="numeric"
          editable={!isDeleteMode}
        />

        <Text>Price (otomatis)</Text>
        <TextInput
          style={[styles.input, { backgroundColor: "#eee" }]}
          value={price}
          editable={false}
        />

        <TouchableOpacity
          style={[styles.btnAdd, isDeleteMode && { backgroundColor: "#aaa" }]}
          onPress={handleCreate}
          disabled={isDeleteMode}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>+ Add Data</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btnDelete, !isDeleteMode && { backgroundColor: "#aaa" }]}
          onPress={handleDelete}
          disabled={!isDeleteMode}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Delete</Text>
        </TouchableOpacity>
      </View>
    </MainLayout>
  );
}

const styles = StyleSheet.create({
  form: { gap: 12 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 8, borderRadius: 6 },
  btnAdd: { backgroundColor: "#2196F3", padding: 12, borderRadius: 8, marginTop: 16 },
  btnDelete: { backgroundColor: "#F44336", padding: 12, borderRadius: 8, marginTop: 8 }
});
