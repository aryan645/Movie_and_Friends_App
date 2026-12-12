import React, { useEffect, useState } from "react";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../types/types";
import { API_BASE_URL } from "../configs/config";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { MainTabParamList } from "../types/types";
import { useAuth } from "../Contexts/AuthContext";
type HealthResponse= {
    status: string
}
type Props= BottomTabScreenProps<MainTabParamList, 'Home'>
const TAG= "--HomeScreen--"
export const HomeScreen =({route, navigation}: Props)=>{
    const {user}= useAuth()
    console.log("UserId", user?.name);

    return(
        <SafeAreaView>
        <Text>
        Welcome Home {user?.name} 
        </Text>
    </SafeAreaView>
    )
    
}