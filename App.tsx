


import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from './src/Screens/LoginScreen';
import { HomeScreen } from './src/Screens/HomeScreen';
import { RootStackParamList } from './src/types/types';
import { RegisterScreen } from './src/Screens/RegisterScreen';
const Stack= createNativeStackNavigator<RootStackParamList>();
function App() {
  return (
  <NavigationContainer>
    <StatusBar barStyle="light-content" />
    <Stack.Navigator
      initialRouteName='Login'
      screenOptions={{
        headerStyle: { backgroundColor: '#1e293b' },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen name='Login' component={LoginScreen}/>
      <Stack.Screen name='Home' component={HomeScreen} />
      <Stack.Screen name="Registger" component={RegisterScreen}/>
    </Stack.Navigator>
    
  </NavigationContainer>
  );
}



export default App;
