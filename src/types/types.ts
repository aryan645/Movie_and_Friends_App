import type { NavigatorScreenParams } from "@react-navigation/native"

export type MainTabParamList={
    Home: {userId: string, name: string},
    Search:undefined
}
export type Movie = {
    id: number;
    title: string;
    language: string;
    overview: string;
    rel_date: string;
    adult: boolean;
    avg_rat: number;
    vote_count: number;
    poster: string | null;
};

export type RootStackParamList={
    Login: undefined,
    Registger: undefined,
    MainTabs: NavigatorScreenParams<MainTabParamList>;
}