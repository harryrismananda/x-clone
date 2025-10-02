import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CreatePostScreen from '../screens/CreatePostScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SideBarNavigator from './SideBarNavigator';
import AddCommentScreen from '../screens/AddCommentScreen';
import PostDetailScreen from '../screens/PostDetailScreen';

const Stack = createNativeStackNavigator()



const MainNavigator = () => {
  return (
    <Stack.Navigator>
      {/* Buat navigasi untuk home -> post detail */}
      <Stack.Screen name="SideBarNavigator" component={SideBarNavigator} options={{headerShown: false}} />
      <Stack.Screen name="CreatePostScreen" component={CreatePostScreen} options={{headerShown: false}} />
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} options={{headerShown: false}} />
      <Stack.Screen name="PostDetailScreen" component={PostDetailScreen} options={{headerShown: false}} />
      <Stack.Screen name="AddCommentScreen" component={AddCommentScreen} options={{headerShown: false}} />
    </Stack.Navigator>
  )
}

export default MainNavigator

