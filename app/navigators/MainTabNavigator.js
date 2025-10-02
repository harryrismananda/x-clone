import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import PostDetailScreen from '../screens/PostDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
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
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#000000',
          borderTopWidth: 0.5,
          borderTopColor: '#2f3336',
          height: 60,
        },
        tabBarActiveTintColor: '#ffffff',
        tabBarInactiveTintColor: '#71767b',
        tabBarShowLabel: false,
      }}
    >
       {/* Buat navigasi untuk home -> post detail */}
      <Tab.Screen 
        name="HomeNav" 
        component={HomeNav} 
        options={{
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'home' : 'home-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }} 
      />
      
      {/* buat navigasi untuk search -> profilescreen */}
      <Tab.Screen 
        name="SearchNav" 
        component={SearchNav} 
        options={{
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'search' : 'search-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }} 
      />
    </Tab.Navigator>
  )
}

export default MainTabNavigator