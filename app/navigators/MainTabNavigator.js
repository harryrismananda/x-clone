import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import PostDetailScreen from '../screens/PostDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator();

const HomeNav = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeScreen" component={HomeScreen} options={{headerShown: false}} />
      {/* <Stack.Screen name="PostDetailScreen" component={PostDetailScreen} options={{headerShown: false}} /> */}
    </Stack.Navigator>
  )
}

const SearchNav = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="SearchScreen" component={SearchScreen} options={{headerShown: false}} />
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} options={{headerShown: false}} />
    </Stack.Navigator>
  )
}

const MainTabNavigator = () => {
  return (
    <Tab.Navigator>
       {/* Buat navigasi untuk home -> post detail */}
      <Tab.Screen name="HomeNav" component={HomeNav} options={{headerShown: false}} />
      
      {/* buat navigasi untuk search -> profilescreen */}
      <Tab.Screen name="SearchNav" component={SearchNav} options={{headerShown: false}} />
    </Tab.Navigator>
  )
}

export default MainTabNavigator