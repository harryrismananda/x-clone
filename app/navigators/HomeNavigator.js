import { createNativeStackNavigator } from "@react-navigation/native-stack"
import HomeScreen from "../screens/HomeScreen"
import FollowNavigator from "./FollowNavigator"
import UserProfileScreen from "../screens/UserProfileScreen"
import PostDetailScreen from "../screens/PostDetailScreen"
import ProfileScreen from "../screens/ProfileScreen"

const Stack = createNativeStackNavigator()

const HomeNavigator = ({route}) => {
  const { userId } = route.params ?? {}
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeScreen" component={HomeScreen} options={{headerShown: false}} />
      <Stack.Screen name="FollowNavigator" component={FollowNavigator} options={{headerShown: false}} initialParams={{ userId }} />
      <Stack.Screen name="UserProfile" component={UserProfileScreen} options={{headerShown: false}} />
      <Stack.Screen name="Profile" component={ProfileScreen} options={{headerShown: false}} />
      <Stack.Screen name="PostDetail" component={PostDetailScreen} options={{headerShown: false}} />
    </Stack.Navigator>
  )
}

export default HomeNavigator