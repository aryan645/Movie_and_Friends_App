import React, { createContext, useContext, useEffect, useState } from "react";
import  AsyncStorage from "@react-native-async-storage/async-storage";
import { API_BASE_URL } from "../configs/config";
type User= {id: number, name: string, email: string}

type AuthContextType={
    user: User|null;
    isLoading: boolean;
    login:(token: string, user: User)=> Promise<void>;
    logout:()=>Promise<void>
}

const AuthContext= createContext<AuthContextType | undefined>(undefined)

export const AuthProvider= ({children}:{children: React.ReactNode})=>{
    const [user, setUser]= useState<User|null>(null)
    const [isLoading, setIsLoading]= useState(true)
    useEffect(()=>{
        const restoreSession= async()=>{
            try {
                const token= await AsyncStorage.getItem("authToken")
                if(!token){
                    setUser(null)
                    return
                }
                const response= await fetch(`${API_BASE_URL}/auth/me`,{
                    method:"GET",
                    headers:{
                        Accept: "application/json",
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },    
                })
                const result= await response.json()
                if(response.status===200){
                    setUser(result?.user ?? null)
                } else {
                    if (response.status === 401) {
                        await AsyncStorage.removeItem("authToken")
                    }
                    setUser(null)
                }
            } catch (error) {
                console.log("restoreSession error:", error)
                setUser(null)
            } finally {
                setIsLoading(false)
            }
        }
        restoreSession()
    },[])

    const login= async(token: string, user: User)=>{
       await AsyncStorage.setItem("authToken", token)
       setUser(user)
    }
    const logout=async()=>{
        await AsyncStorage.removeItem("authToken")
        setUser(null)
    }

    return (
       < AuthContext.Provider value={{user, isLoading, login, logout}}>
        {children}
       </AuthContext.Provider>
    )


}

export const useAuth=()=>{
    const ctx= useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return ctx
}