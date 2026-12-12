


import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from './src/Screens/LoginScreen';
import { HomeScreen } from './src/Screens/HomeScreen';
import { RootStackParamList , MainTabParamList} from './src/types/types';
import { RegisterScreen } from './src/Screens/RegisterScreen';
import { Search } from './src/Screens/Search';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AuthProvider, useAuth } from './src/Contexts/AuthContext';
import { SplashScreen } from './src/Screens/SplashScreen';
const Tab= createBottomTabNavigator<MainTabParamList>()
const Stack= createNativeStackNavigator<RootStackParamList>();

function RootNavigator(){
  const {user, isLoading}= useAuth();



  return(
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1e293b' },
        headerTintColor: '#fff',
      }}
    >{
      isLoading ?( <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }}/>):
      user?( <Stack.Screen name="MainTabs" component={MainTabs} options={{headerShown:false}} />):
      (<Stack.Group>
          <Stack.Screen name='Login' component={LoginScreen}/>
      <Stack.Screen name="Registger" component={RegisterScreen}/>
      </Stack.Group>)
    }
    
     
    </Stack.Navigator>
  )
}

function MainTabs(){
  return(
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#1e293b" },
        headerTintColor: "#fff",
        tabBarStyle: { backgroundColor: "#1e293b" },
        tabBarActiveTintColor: "#38bdf8",
        tabBarInactiveTintColor: "#94a3b8",
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={Search} />
    </Tab.Navigator>
  )
}
function App() {
  return (
    <AuthProvider>
  <NavigationContainer>
    <StatusBar barStyle="light-content" />
    
    <RootNavigator />
  </NavigationContainer>
   </AuthProvider>
  );
}



export default App;
