import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { MainTabParamList } from "../types/types";
import { API_BASE_URL } from "../configs/config";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MovieCard } from "../Components/movieComponents";
const TAG="--Search--"
type Props = BottomTabScreenProps<MainTabParamList, "Search">;
type Movie={
    id: number, 
    title: string,
    language: string,
    overview: string,
    rel_date: string,
    adult:boolean,
    avg_rat: number,
    vote_count: number ,
    poster: string | null
}
export  const Search=({navigation}: Props)=>{
    const [searchText, setSearchText] = useState<string>("")
    const [searchRes, setSearchResult]= useState<Movie[]>([])
    const [error, setError]= useState<string | null>(null)
    const [loading, setLoading]= useState(false)
    const fetchSearchResult= async()=>{
        const trimmed= searchText.trim();
        if(!trimmed || loading) return;
        setError(null)
        setLoading(true)
        try {
            const token= await AsyncStorage.getItem("authToken")
            const url= `${API_BASE_URL}/movie/search?query=${encodeURIComponent(trimmed)}`
            const response= await fetch(url,{
                method:"GET",
                 headers:{
                Accept: "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            })
            const result= await response.json();
            if(response.status===200){
                setSearchResult(result.data)
            }else{
                 setError(result.error || "Search failed");
            }
        } catch (err) {
           console.log(TAG,"Err", err);
           setError(err instanceof Error ? err.message : "Something went wrong")
        } finally {
            setLoading(false)
        }
    }
 
    return(
        <SafeAreaView style={{flex:1}}>
            <View style={{flexDirection:'row'}}>
              <View style={{flex: 1}}>
                 <TextInput
                             style={styles.input}
                             placeholder="Search"
                             value={searchText}
                             onChangeText={setSearchText}
                             autoCapitalize="none"
                             autoCorrect={false}
                             returnKeyType="search"
                             onSubmitEditing={fetchSearchResult}
                           />
              </View>
            <View style={styles.SearchText}>
                <TouchableOpacity onPress={fetchSearchResult} disabled={loading}>
                    <Text>
                        {loading ? "Searching..." : "Search"}
                    </Text>
                </TouchableOpacity>
            </View>
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
           {searchRes &&
            <View style={{flex:1}}>
                <FlatList
                data={searchRes}
                keyExtractor={(item)=>item.id.toString()}
                renderItem={({item})=>(
                    <MovieCard 
                    movie={item}
                    onPress={() => console.log("Tapped:", item.title)}
                    />
    )}
                >

                </FlatList>
            </View>}
        </SafeAreaView>
    )
}

const styles= StyleSheet.create({
    input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginHorizontal: 12
  },
  SearchText:{
      borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginRight: 12
  },
  errorText: {
    color: "red",
    fontSize: 13,
    marginHorizontal: 12,
    marginTop: 8,
  }
})