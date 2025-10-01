import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import MainNavigator from './navigators/MainNavigator';



const Stack = createNativeStackNavigator();


export default function App() {
  return (
    <NavigationContainer> 
       <Stack.Navigator>
            <Stack.Screen name="LoginScreen" component={LoginScreen} />
            <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
            <Stack.Screen name="MainNavigator" component={MainNavigator} options={{headerShown: false}} />
          </Stack.Navigator>
    </NavigationContainer>
  );
}

