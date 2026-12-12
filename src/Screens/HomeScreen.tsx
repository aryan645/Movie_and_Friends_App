import React, { useEffect, useState } from "react";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../types/types";
import { API_BASE_URL } from "../configs/config";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { MainTabParamList } from "../types/types";
type HealthResponse= {
    status: string
}
type Props= BottomTabScreenProps<MainTabParamList, 'Home'>
const TAG= "--HomeScreen--"
export const HomeScreen =({route, navigation}: Props)=>{
    const {userId, name}= route.params
    const [data, setData]= useState("Checking ...")
    console.log("UserId", userId);

  
    useEffect(()=>{
       const fetchHealth= async()=>{
        try{
            const response= await fetch(`${API_BASE_URL}/health`)
            const data: HealthResponse= await response.json();
            console.log(TAG, "Res:", data);
            if(response.status===200){
                 setData(data.status)
            }
           
        }catch(error){
            console.log(TAG, "Fetch failed");
            setData("Error");
        }
       
    }
     fetchHealth()
                
    },[])
    return(
        <SafeAreaView>
        <Text>
        Welcome Home {name} you are doing {data}  
        </Text>
    </SafeAreaView>
    )
    
}