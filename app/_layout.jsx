import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,  
        headerStyle: { backgroundColor: "#1e90ff" },
        headerTintColor: "#fff",
        headerTitleAlign: "center",
        animation: "slide_from_right", 
      }}
    >
      <Stack.Screen 
        name="signup" 
        options={{ title: "SignUp" }} 
      />
      <Stack.Screen 
        name="login" 
        options={{ title: "Login" }} 
      />
      <Stack.Screen 
        name="index" 
        options={{ title: "Index" }} 
      />
    </Stack>
  );
}
