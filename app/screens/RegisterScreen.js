import { useNavigation } from '@react-navigation/native'
import { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Dimensions,
  StatusBar,
  ScrollView 
} from 'react-native'
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';

const { width, height } = Dimensions.get('window')

const REGISTER = gql`
mutation register($newUser: UserInput) {
  registerUser(newUser: $newUser)
}
`


const RegisterScreen = () => {
  const navigation = useNavigation()
  const [register, {loading, data, error}] = useMutation(REGISTER,
    {onCompleted: () => {
      navigation.navigate("LoginScreen")
    }

    }
  );
  const [form, setForm] = useState({
    name:"",
    username:"",
    email: "",
    password: ""
  })

  const handleChange = (text, name) => {
    setForm({
      ...form, 
      [name]:text
    })
  }
  

  const handleRegister = () => {
    register({
      variables:
      {
        newUser:{
          email: form.email,
          name: form.name,
          username: form.username,
          password: form.password
        }
      }
    })
    
    
  }
  if (loading) return <View><Text>loading...</Text></View>
  return (
    <SafeAreaView style={styles.container}>
    <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.headerContainer}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>✕</Text>
          </TouchableOpacity>
          
          <View style={styles.logoContainer}>
            <View style={styles.logoPlaceholder}>
              <Text style={styles.logoText}>𝕏</Text>
            </View>
          </View>
        </View>

        {/* Main Content */}
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Create your account</Text>
          
          {/* Input Fields */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#71767b"
              value={form.email}
              onChangeText={(text) => {
                handleChange(text, "email")
              }}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#71767b"
              value={form.name}
                onChangeText={(text) => {
                handleChange(text, "name")
              }}
              autoCapitalize="words"
              autoComplete="name"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor="#71767b"
              value={form.username}
                onChangeText={(text) => {
                handleChange(text, "username")
              }}
              autoCapitalize="none"
              autoComplete="username"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#71767b"
              value={form.password}
                onChangeText={(text) => {
                handleChange(text, "password")
              }}
              secureTextEntry
              autoComplete="new-password"
            />
          </View>

          {/* Terms Text */}
          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>
              By signing up, you agree to the{' '}
              <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
              <Text style={styles.termsLink}>Privacy Policy</Text>, including{' '}
              <Text style={styles.termsLink}>Cookie Use</Text>.
            </Text>
          </View>
          {error && <Text style={{color: "red"}}>{error?.message}</Text>}
          {/* Register Button */}
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={handleRegister}
          >
            <Text style={styles.primaryButtonText}>
              Sign up
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomContainer}>
          <View style={styles.signInPrompt}>
            <Text style={styles.signInText}>Have an account already? </Text>
            <TouchableOpacity onPress={() => navigation.navigate("LoginScreen")}>
              <Text style={styles.signInLink}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default RegisterScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 20,
  },
  backButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  backButtonText: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  logoContainer: {
    flex: 1,
    alignItems: 'center',
    marginRight: 34, // To center the logo accounting for back button
  },
  logoPlaceholder: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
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
  termsContainer: {
    marginBottom: 32,
  },
  termsText: {
    color: '#71767b',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'left',
  },
  termsLink: {
    color: '#1d9bf0',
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
  bottomContainer: {
    paddingHorizontal: 32,
    paddingBottom: 32,
  },
  signInPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInText: {
    color: '#71767b',
    fontSize: 15,
  },
  signInLink: {
    color: '#1d9bf0',
    fontSize: 15,
    fontWeight: '400',
  },
})