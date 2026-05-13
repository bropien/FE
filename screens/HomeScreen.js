import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import axios from "axios";
import MainLayout from "../components/MainLayout";

const BASE_URL = "http://10.1.11.239:8080/api/building/getAll";

export default function HomeScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(BASE_URL)
      .then(res => setData(res.data))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={{ padding: 12, borderBottomWidth: 1, borderColor: "#ddd" }}
      onPress={() => navigation.navigate("Detail", { item })}
    >
      <Text style={{ fontWeight: "bold" }}>{item.buildingName}</Text>
      <Text>Rp {item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <MainLayout title="Home" navigation={navigation}>
      <TouchableOpacity
        style={{ backgroundColor: "#3960b2", padding: 12, borderRadius: 8, marginBottom: 16 }}
        onPress={() => navigation.navigate("Detail", { item: null })}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>+ Add Data</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" />
      ) : (
        <FlatList
          data={data}
          keyExtractor={item => item.idBuilding.toString()}
          renderItem={renderItem}
        />
      )}
    </MainLayout>
  );
}
