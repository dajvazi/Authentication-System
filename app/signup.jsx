import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, Image } from "react-native";

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Sign up to get started</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={() => Alert.alert("Account created!")}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#f2f6fc",
    padding:20 
  },
  card: {
    width:"100%", 
    backgroundColor:"#fff", 
    borderRadius:25, 
    padding:35, 
    shadowColor:"#000", 
    shadowOffset:{ width:0, height:12 }, 
    shadowOpacity:0.12, 
    shadowRadius:20, 
    elevation:12
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#1e1e1e",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#6b6b6b",
    marginBottom: 25,
    textAlign: "center",
  },
  input: {
    height: 55,
    borderColor: "#e0e0e0",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 18,
    marginBottom: 18,
    backgroundColor: "#fafafa",
  },
  button: {
    height: 55,
    borderRadius: 14,
    backgroundColor: "#4e9efc",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#4e9efc",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 6, 
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  link: {
    textAlign: "center",
    color: "#4e9efc",
    fontWeight: "600",
    fontSize: 14,
  },
});
