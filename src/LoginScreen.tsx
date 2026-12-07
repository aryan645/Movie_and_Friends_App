import React from "react";
import { Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "./types";

type Props= NativeStackScreenProps<RootStackParamList , 'Login'>
//here we are giving NativeStackScreenProps two info that rootstackparamlist, which says you have this map of whole app, and Login tell that you are here.. 
export const LoginScreen = ({navigation}: Props) => {
    return (
    <SafeAreaView>
        <Button title="GO to home screen" 
        onPress={() => navigation.navigate('Home', {userId:'1234'})
        }>
        </Button>
    </SafeAreaView>)

}