import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authService } from "../../api/firebase";

export default function HomeScreen({ navigation }) {
  const [mhs, setMhs] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await AsyncStorage.getItem("user"); 
      if (data) setMhs(JSON.parse(data));
    } catch (e) {
      console.log("Error loadData:", e);
    }
  };

  const handleLogout = async () => {
    try {
      await authService.signOut(); 
      await AsyncStorage.removeItem("user"); 

      navigation.reset({
        index: 0,
        routes: [{ name: "Login" }],
      });
    } catch (e) {
      alert("Gagal logout: " + e.message);
    }
  };

  if (!mhs)
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator size="large" color="hotpink" />
        <Text style={{ marginTop: 10 }}>Loading...</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}> Data Mahasiswa</Text>

        <Text style={styles.label}>Nama:</Text>
        <Text style={styles.value}>{mhs.Nama}</Text>

        <Text style={styles.label}>NIM:</Text>
        <Text style={styles.value}>{mhs.NIM}</Text>

        <Text style={styles.label}>Prodi:</Text>
        <Text style={styles.value}>{mhs.Prodi}</Text>

        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{mhs.Email}</Text>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutTxt}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  loadingScreen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },

  card: {
    width: "90%",
    backgroundColor: "#fefefe",
    padding: 25,
    borderRadius: 20,
    elevation: 5,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    color: "#555",
  },

  value: {
    fontSize: 16,
    marginBottom: 8,
    color: "#000",
  },

  logoutBtn: {
    backgroundColor: "hotpink",
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },

  logoutTxt: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
