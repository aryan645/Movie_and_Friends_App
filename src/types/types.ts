import type { NavigatorScreenParams } from "@react-navigation/native"

export type MainTabParamList={
    Home: {userId: string, name: string},
    Search:undefined
}

export type RootStackParamList={
    Login: undefined,
    Registger: undefined,
    MainTabs: NavigatorScreenParams<MainTabParamList>;
}