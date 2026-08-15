import React, { useState } from "react";
import {View,Text,TextInput,Button,StyleSheet,} from "react-native";


export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {

   
    if (
      username.trim().length === 0 ||
      password.trim().length === 0
    ) {
      setMessage("Please enter both username and password.");
      return;
    }

  
    if (
      username === "admin" &&
      password === "1234"
    ) {
      setIsLoggedIn(true);
    } else {
      setMessage("Invalid credentials. Try again.");
    }
  };


  if (isLoggedIn) {
    return (
      <View style={styles.successContainer}>
        <Text style={styles.successMessage}>
          Login successful!
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.welcome}>
        Welcome, please log in
      </Text>

      <Text style={styles.label}>
        Username
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter username"
        value={username}
        onChangeText={setUsername}
        
      />

      <Text style={styles.label}>
        Password
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
        
      />

      <View style={styles.button}>
        <Button
          title="Login"
          onPress={handleLogin}
        />
      </View>

      <Text style={styles.errorMessage}>
        {message}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  welcome: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#3e2723",
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#3e2723",
  },

  input: {
    borderWidth: 1,
    borderColor: "#8d6e63",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: "#ffffff",
    fontSize: 16,
  },

  button: {
    marginTop: 10,
    borderRadius: 8,
    overflow: "hidden",
  },

  errorMessage: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    fontWeight: "bold",
    color: "red",
  },

  successContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },

  successMessage: {
    fontSize: 26,
    fontWeight: "bold",
    color: "green",
  },
});