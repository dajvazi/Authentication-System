import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { useRouter } from "expo-router";




export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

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

      <TouchableOpacity style={styles.button} onPress={() => Alert.alert("Logged in!")}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/signup")}>
        <Text style={styles.link}>Don't have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#f0f4f8",
    padding:20
  },
  card: {
    width:"100%",
    backgroundColor:"#fff",
    borderRadius:20,
    padding:30,
    shadowColor:"#000",
    shadowOffset:{ width:0, height:10 },
    shadowOpacity:0.1,
    shadowRadius:20,
    elevation:10
  },
  title: {
    fontSize:28,
    fontWeight:"bold",
    color:"#1e1e1e",
    marginBottom:10,
    textAlign:"center"
  },
  subtitle: {
    fontSize:16,
    color:"#555",
    marginBottom:30,
    textAlign:"center"
  },
  input: {
    height:50,
    borderColor:"#ddd",
    borderWidth:1,
    borderRadius:12,
    paddingHorizontal:15,
    marginBottom:20,
    backgroundColor:"#f9f9f9"
  },
  button: {
    height:50,
    borderRadius:12,
    backgroundColor:"#1e90ff",
    justifyContent:"center",
    alignItems:"center",
    marginBottom:15,
    shadowColor:"#1e90ff",
    shadowOffset:{ width:0, height:10 },
    shadowOpacity:0.3,
    shadowRadius:20,
    elevation:5
  },
  buttonText: {
    color:"#fff",
    fontSize:18,
    fontWeight:"bold"
  },
  link: {
    textAlign:"center",
    color:"#1e90ff",
    fontWeight:"600",
    fontSize:14
  }
});
