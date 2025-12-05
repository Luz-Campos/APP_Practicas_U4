import { StatusBar } from "expo-status-bar";
import { useState, useRef } from "react";
import { StyleSheet, Text, View, Pressable, Animated } from "react-native";
import { GestureHandlerRootView, TextInput } from "react-native-gesture-handler";
import { ref, set } from "firebase/database";
import { db } from "./components/config";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function App() {

  const [username, setName] = useState('');
  const [email, setEmail] = useState('');

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const animatePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.9,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  const animatePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  function create() {
    set(ref(db, 'users/' + username), {
      username: username,
      email: email
    })
      .then(() => {
        alert('Datos enviados');
        setName('');
        setEmail('');
      })
      .catch((error) => {
        alert(error);
      });
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <LinearGradient
        colors={["#1e3a8a", "#10b981", "#000000"]}
        style={styles.background}
      >

        <View style={styles.card}>
          <Ionicons name="cloud-upload-outline" size={60} color="white" style={{ alignSelf: "center", marginBottom: 10 }} />
          <Text style={styles.title}>Firebase CRUD</Text>

          <View style={styles.inputWrapper}>
            <Ionicons name="person-circle-outline" size={24} color="white" />
            <TextInput
              value={username}
              onChangeText={(username) => setName(username)}
              placeholder="Username"
              style={styles.textBoxes}
              placeholderTextColor="rgba(255, 255, 255, 1)"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Ionicons name="mail-outline" size={24} color="white" />
            <TextInput
              value={email}
              onChangeText={(email) => setEmail(email)}
              placeholder="Email"
              style={styles.textBoxes}
              placeholderTextColor="rgba(255, 255, 255, 1)"
            />
          </View>

          {/* Botón animado */}
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Pressable
              style={styles.button}
              onPressIn={animatePressIn}
              onPressOut={animatePressOut}
              onPress={create}
            >
              <Ionicons name="send" size={22} color="white" style={{ marginRight: 8 }} />
              <Text style={styles.buttonText}>Enviar Datos</Text>
            </Pressable>
          </Animated.View>

        </View>
      </LinearGradient>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
    elevation: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 25,
    textAlign: "center",
    color: "white",
    letterSpacing: 1,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 1)",
    borderRadius: 14,
    marginVertical: 10,
    paddingHorizontal: 12,
  },

  textBoxes: {
    flex: 1,
    fontSize: 18,
    padding: 14,
    color: "white",
  },

  button: {
    flexDirection: "row",
    marginTop: 25,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    paddingVertical: 14,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 1)",
    elevation: 5,
    gap: 6,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});
