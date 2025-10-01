import { useNavigation } from '@react-navigation/native'
import { useState } from 'react'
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

const { width, height } = Dimensions.get('window')

const LoginScreen = () => {
  const navigation = useNavigation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    // TODO: Add login logic
    navigation.navigate("MainNavigator")
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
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
            placeholderTextColor="#536471"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#536471"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        {/* Sign In Button */}
        <TouchableOpacity 
          style={[styles.primaryButton, (!email || !password) && styles.disabledButton]}
          onPress={handleLogin}
          disabled={!email || !password}
        >
          <Text style={[styles.primaryButtonText, (!email || !password) && styles.disabledButtonText]}>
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
    backgroundColor: '#ffffff',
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
    color: '#000000',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0f1419',
    marginBottom: 32,
    textAlign: 'left',
  },
  inputContainer: {
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cfd9de',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 17,
    marginBottom: 16,
    backgroundColor: '#ffffff',
    color: '#0f1419',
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
    backgroundColor: '#8ecdf8',
  },
  disabledButtonText: {
    color: '#ffffff',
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
    color: '#536471',
    fontSize: 15,
  },
  signUpLink: {
    color: '#1d9bf0',
    fontSize: 15,
    fontWeight: '400',
  },
})