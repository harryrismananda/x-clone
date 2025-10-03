import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AuthNavigator from "./navigators/AuthNavigator";
import { useEffect, useState } from "react";
import AuthContext from "./contexts/AuthContext";
import MainNavigator from "./navigators/MainNavigator";
import { ApolloProvider } from "@apollo/client/react";
import client from "./config/apollo";
import * as SecureStore from 'expo-secure-store';





export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // console.log(isLoggedIn);


  const checkToken = async () => {
    const token = await SecureStore.getItemAsync("access_token")
    if(token) setIsLoggedIn(true)
  }

  useEffect(() => {
    checkToken()    
    
  },[])

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
      }}
    >
      <ApolloProvider client={client}>
        <SafeAreaProvider>
          <NavigationContainer>
            {isLoggedIn ? <MainNavigator /> : <AuthNavigator />}
          </NavigationContainer>
        </SafeAreaProvider>
      </ApolloProvider>
    </AuthContext.Provider>
  );
}
