import firebase from "@react-native-firebase/app";
import auth from "@react-native-firebase/auth";
import firestore from "@react-native-firebase/firestore";

// auth instance
export const authService = auth();

// firestore instance
export const db = firestore();

export { firebase };
