import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image source={{uri:"https://i.ibb.co/2KzLqkc/welcome.png"}} style={styles.image} />
      <Text style={styles.title}>Welcome to AuthApp</Text>
      <Text style={styles.subtitle}>Your professional authentication system</Text>

      <View style={styles.buttons}>
        <TouchableOpacity style={[styles.button, {backgroundColor:"#1e90ff"}]} onPress={()=>router.push("/login")}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, {backgroundColor:"#32cd32"}]} onPress={()=>router.push("/signup")}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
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
  image: {
    width:150,
    height:150,
    marginBottom:30
  },
  title: {
    fontSize:28,
    fontWeight:"bold",
    color:"#222",
    textAlign:"center",
    marginBottom:10
  },
  subtitle: {
    fontSize:16,
    color:"#555",
    textAlign:"center",
    marginBottom:30
  },
  buttons: {
    width:"100%"
  },
  button: {
    height:50,
    borderRadius:12,
    justifyContent:"center",
    alignItems:"center",
    marginBottom:15,
    shadowColor:"#000",
    shadowOffset:{ width:0, height:8 },
    shadowOpacity:0.2,
    shadowRadius:20,
    elevation:5
  },
  buttonText: {
    color:"#fff",
    fontSize:18,
    fontWeight:"bold"
  }
});
