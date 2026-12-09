import React, { useEffect, useState } from "react";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "./types";
type HealthResponse= {
    status: string
}
type Props= NativeStackScreenProps<RootStackParamList, 'Home'>
const TAG= "--HomeScreen--"
export const HomeScreen =({route, navigation}: Props)=>{
    const {userId}= route.params
    const [data, setData]= useState("")
    console.log("UserId", userId);

   
    useEffect(()=>{
       const fetchHealth= async()=>{
        try{
            const response= await fetch("http://192.168.1.2:3000/health")
            const data: HealthResponse= await response.json();
            console.log(TAG, "Res:", data);
            setData(data.status)
        }catch(error){
            console.log(TAG, "Fetch failed");
        }
       
    }
     fetchHealth()
                
    },[])
    return(
        <SafeAreaView>
        <Text>
        Welcome Home {userId} you are doing {data}  
        </Text>
    </SafeAreaView>
    )
    
}