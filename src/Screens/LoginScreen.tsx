import React, { useState } from "react";
import { Button, TextInput, View, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../types/types";
const TAG= "--Login--"
type Props= NativeStackScreenProps<RootStackParamList , 'Login'>
//here we are giving NativeStackScreenProps two info that rootstackparamlist, which says you have this map of whole app, and Login tell that you are here.. 
export const LoginScreen = ({navigation}: Props) => {
    const [email, setEmail]= useState("")
    const [password, setPassword]= useState("")

    const handleLogin=()=>{
        console.log(TAG, "Add login logic"
        );
    }
    const handleRegisterClick=()=>{
        navigation.navigate("Registger")
    }
    return (
    <SafeAreaView style= {styles.container}>
          <Text style ={styles.title}>
            Log in
          </Text>

          <TextInput style={styles.input}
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
      <Button title="Log In" onPress={handleLogin} />
      <Text style ={styles.title}> 
        New to the app
      </Text>
         <Button title="Register" onPress={handleRegisterClick} />
    </SafeAreaView>)

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
});