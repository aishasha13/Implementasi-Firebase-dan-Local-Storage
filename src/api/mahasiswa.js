import firestore from "@react-native-firebase/firestore";

export const getMahasiswa = async () => {
  try {
    const snapshot = await firestore().collection("mahasiswa").get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (e) {
    console.log("Error getMahasiswa:", e);
    return [];
  }
};
