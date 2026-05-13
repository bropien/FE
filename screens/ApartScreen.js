import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";

const BASE_URL = "http://10.1.11.239:8080/api/building/getByType/1  ";

export default function ApartScreen({ navigation }) {
  const [data, setData] = useState([]);
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Apartment List</Text>
      <FlatList
        data={data}
        keyExtractor={item => item.idBuilding.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate("Detail", { building: item })}>
            <Text>{item.buildingName} - {item.location}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
