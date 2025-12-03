import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { authService, db } from "../../api/firebase";

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [prodi, setProdi] = useState("");

  const handleRegister = async () => {
    try {
      const userCred = await authService.createUserWithEmailAndPassword( /**/
        email,
        password
      );

      const uid = userCred.user.uid;

      await db.collection("mahasiswa").doc(uid).set({ /**/
        Nama: nama,
        NIM: nim,
        Prodi: prodi,
        Email: email,
      });

      alert("Daftar Berhasil!");
      navigation.goBack();

    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.box}>
        <Text style={styles.title}>Daftar Akun</Text>

        <TextInput
          style={styles.input}
          placeholder="Nama"
          placeholderTextColor="#aaa"
          value={nama}
          onChangeText={setNama}
        />

        <TextInput
          style={styles.input}
          placeholder="NIM"
          placeholderTextColor="#aaa"
          value={nim}
          onChangeText={setNim}
        />

        <TextInput
          style={styles.input}
          placeholder="Prodi"
          placeholderTextColor="#aaa"
          value={prodi}
          onChangeText={setProdi}
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#aaa"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.registerBtn} onPress={handleRegister}>
          <Text style={styles.registerText}>Daftar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.loginText}>Sudah punya akun? Login</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  box: {
    width: "85%",
    padding: 25,
    borderRadius: 20,
    backgroundColor: "#f9f9f9",
    elevation: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
    color: "#333",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 15,
    fontSize: 16,
  },
  registerBtn: {
    backgroundColor: "hotpink",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  registerText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
  loginBtn: {
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  loginText: {
    color: "hotpink",
    fontSize: 15,
    fontWeight: "bold",
  },
});
