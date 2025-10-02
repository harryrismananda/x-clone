import { useNavigation } from '@react-navigation/native'
import { useContext, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Button, 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Dimensions,
  StatusBar 
} from 'react-native'
import AuthContext from '../contexts/AuthContext';
import * as SecureStore from "expo-secure-store"
import { useMutation } from "@apollo/client/react";
import { gql } from '@apollo/client';


const { width, height } = Dimensions.get('window')

const LOGIN = gql`
mutation loginUser($user: LoginInput) {
  loginUser(user: $user)
}
`

const LoginScreen = () => {
  const {setIsLoggedIn} = useContext(AuthContext);
  const [login, {data, loading, error}] = useMutation(LOGIN, {
    onCompleted: async (res) => {
      await SecureStore.setItemAsync("access_token", res.loginUser)
      setIsLoggedIn(true)
    }
  })
  // console.log(error);
  const navigation = useNavigation()
  const [form, setForm] = useState({
    email: "",
    password: ""
  })
  
  const handleChange = (text, name) => {
    setForm({
      ...form, 
      [name]:text
    })
  }

  const handleLogin = () => {
    login({variables:
      {
        user:{
          email: form.email,
          password: form.password
        }
      }
    })
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>𝕏</Text>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.contentContainer}>
        <Text style={styles.title}>Sign in to X</Text>
        

        {/* Input Fields */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#71767b"
            value={form.email}
            onChangeText={(text) => handleChange(text, "email")}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#71767b"
            value={form.password}
            onChangeText={(text) => handleChange(text, "password")}
            secureTextEntry
          />
        </View>
        {error && <Text style={{color: "red"}}>{error?.message}</Text>}
        {/* Sign In Button */}
        <TouchableOpacity 
          style={styles.primaryButton}
          onPress={handleLogin}
          
        >
          <Text style={styles.primaryButtonText}>
            Sign in
          </Text>
        </TouchableOpacity>

       
        
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomContainer}>
        <View style={styles.signUpPrompt}>
          <Text style={styles.signUpText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("RegisterScreen")}>
            <Text style={styles.signUpLink}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  logoContainer: {
    alignItems: 'center',
    paddingTop: height * 0.08,
    paddingBottom: height * 0.04,
  },
  logoPlaceholder: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 32,
    textAlign: 'left',
  },
  inputContainer: {
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#333639',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 17,
    marginBottom: 16,
    backgroundColor: '#000000',
    color: '#ffffff',
  },
  primaryButton: {
    backgroundColor: '#1d9bf0',
    borderRadius: 50,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
  },
  disabledButton: {
    backgroundColor: '#0f4e78',
  },
  disabledButtonText: {
    color: '#8b98a5',
  },
  forgotPasswordContainer: {
    alignItems: 'flex-start',
  },
  forgotPasswordText: {
    color: '#1d9bf0',
    fontSize: 15,
    fontWeight: '400',
  },
  bottomContainer: {
    paddingHorizontal: 32,
    paddingBottom: 32,
  },
  signUpPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpText: {
    color: '#71767b',
    fontSize: 15,
  },
  signUpLink: {
    color: '#1d9bf0',
    fontSize: 15,
    fontWeight: '400',
  },
})