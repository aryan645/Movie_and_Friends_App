import React, { useState } from "react";
import {
  Button,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../types/types";
import { API_BASE_URL } from "../configs/config";
import AsyncStorage from "@react-native-async-storage/async-storage";
const TAG = "--Login--";
type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export const LoginScreen = ({ navigation }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
const [submitting, setSubmitting] = useState(false); 
  const cleanEmail = email.trim().toLowerCase();
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
  const emailInvalid = email.length > 0 && !isValidEmail;
  const passwordTooShort = password.length > 0 && password.length < 6;
  const isFormValid = isValidEmail && password.length >= 6;
  const disable = !isFormValid || submitting;
    
  const handleLogin =async () => {
    if (disable) return;
    setError(null)
    setSubmitting(true)
    try {
        const response= await fetch(`${API_BASE_URL}/auth/login`,{
            method:'POST',
            headers:{
                Accept: "application/json",
            "Content-Type": "application/json",
            },
            body:JSON.stringify({
                email:cleanEmail,
                password
            })
        });
        const result= await response.json()
        if(response.status===200){
           await AsyncStorage.setItem("authToken", result.token)
            console.log(TAG, "res:", result);
          navigation.reset({
            index: 0,
            routes: [
              {
                name: "MainTabs",
                params: {
                  screen: "Home",
                  params: {
                    userId: String(result?.user?.id ?? ""),
                    name: result?.user?.name ?? "",
                  },
                },
              },
            ],
          });
        }
        else {
        setError(result.error || "Login failed");
        console.log(TAG, "api error:", response.status, result);
      }
    } catch (err) {
        const message =
        err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      console.log(TAG, "error:", err);
    }
    finally{
        setSubmitting(false)
    }
  };

  const handleRegisterClick = () => {
    navigation.navigate("Registger");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Log in</Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>
              Email <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
            />
            {emailInvalid ? (
              <Text style={styles.errorText}>
                Please enter a valid email address
              </Text>
            ) : null}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>
              Password <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Password (min 6 characters)"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            {passwordTooShort ? (
              <Text style={styles.errorText}>
                Password must be at least 6 characters
              </Text>
            ) : null}
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Button
            title={submitting ? "Logging in..." : "Log In"}
            disabled={disable}
            onPress={handleLogin}
          />

          <Text style={styles.title}>New to the app</Text>
          <Button title="Register" onPress={handleRegisterClick} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  fieldGroup: {
    gap: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  required: {
    color: "red",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  errorText: {
    color: "red",
    fontSize: 13,
  },
});
