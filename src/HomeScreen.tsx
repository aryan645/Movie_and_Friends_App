import React from "react";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "./types";

type Props= NativeStackScreenProps<RootStackParamList, 'Home'>

export const HomeScreen =({route, navigation}: Props)=>{
    const {userId}= route.params
    console.log("UserId", userId);
    
    return(
        <SafeAreaView>
        <Text>
        Welcome Home        

        </Text>
    </SafeAreaView>
    )
    
}