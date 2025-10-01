import { useNavigation } from '@react-navigation/native'
import { Button, StyleSheet, Text, View } from 'react-native'


const LoginScreen = () => {
  const navigation = useNavigation()
  return (
    <View style={styles.container}>
      <Text>LoginScreen dong</Text>
      <Button title='Button' onPress={() => {
        alert("alert nih")
      }} />
      <Button title='Button ke Register Page' onPress={() => {
        navigation.navigate("RegisterScreen")
      }} />
      <Button title='Button ke Home Page' onPress={() => {
        navigation.navigate("MainNavigator")
      }} />
    </View>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
})