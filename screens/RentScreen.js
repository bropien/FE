import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import axios from "axios";
import MainLayout from "../components/MainLayout";

const BASE_URL_ALL   = "http://10.1.11.239:8080/api/building/getAll";   
const BASE_URL_APART = "http://10.1.11.239:8080/api/building/getByType/1"; 
const BASE_URL_HOUSE = "http://10.1.11.239:8080/api/building/getByType/2";

export default function RentScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async (url) => {
    setLoading(true);
    try {
      const res = await axios.get(url);
      setData(Array.isArray(res.data) ? res.data : []);
    } catch {
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(BASE_URL_ALL);
  }, []);

  const renderItem = ({ item }) => (
    <View style={{ padding: 12, borderBottomWidth: 1, borderColor: "#ddd" }}>
      <Text style={{ fontWeight: "bold" }}>{item.buildingName}</Text>
      <Text>{item.location}</Text>
    </View>
  );

  return (
    <MainLayout title="Rent" navigation={navigation}>
      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" />
      ) : (
        <FlatList
          data={data}
          keyExtractor={item => item.idBuilding.toString()}
          renderItem={renderItem}
        />
      )}

      <View style={{ flexDirection: "row", justifyContent: "space-around", marginTop: 16 }}>
        <TouchableOpacity
          style={{ backgroundColor: "#2196F3", padding: 12, borderRadius: 8 }}
          onPress={() => fetchData(BASE_URL_APART)}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Apartment</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ backgroundColor: "#4CAF50", padding: 12, borderRadius: 8 }}
          onPress={() => fetchData(BASE_URL_HOUSE)}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>House</Text>
        </TouchableOpacity>
      </View>
    </MainLayout>
  );
}
