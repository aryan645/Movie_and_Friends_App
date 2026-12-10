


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
    <Stack.Navigator initialRouteName='Login'>
      <Stack.Screen name='Login' component={LoginScreen}/>
      <Stack.Screen name='Home' component={HomeScreen} />
      <Stack.Screen name="Registger" component={RegisterScreen}/>
    </Stack.Navigator>
    
  </NavigationContainer>
  );
}



export default App;
