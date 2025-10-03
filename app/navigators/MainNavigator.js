import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CreatePostScreen from '../screens/CreatePostScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SideBarNavigator from './SideBarNavigator';
import AddCommentScreen from '../screens/AddCommentScreen';
import PostDetailScreen from '../screens/PostDetailScreen';
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { Text, View } from 'react-native';
import ProfileContext from '../contexts/ProfileContext';
import UserProfileScreen from '../screens/UserProfileScreen';

const Stack = createNativeStackNavigator()

const USER_PROFILE = gql`
query GetUserProfile {
  getUserProfile {
    _id
    email
    followersData {
      username
      name
      _id
    }
    followingData {
      _id
      name
      username
    }
    name
    username
  }
}
`

const MainNavigator = () => {
  const {data, loading, error} = useQuery(USER_PROFILE);

  const profileData = data
  if(loading) return <View><Text>loading...</Text></View>
  if(error) return <View><Text>error...</Text></View>
  return (
    <ProfileContext.Provider value={profileData}> 
    <Stack.Navigator>
      {/* Buat navigasi untuk home -> post detail */}
      <Stack.Screen name="SideBarNavigator" component={SideBarNavigator} options={{headerShown: false}} />
      <Stack.Screen name="CreatePostScreen" component={CreatePostScreen} options={{headerShown: false}} />
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} options={{headerShown: false}} />
      <Stack.Screen name="UserProfileScreen" component={UserProfileScreen} options={{headerShown: false}} />
      <Stack.Screen name="PostDetailScreen" component={PostDetailScreen} options={{headerShown: false}} />
      <Stack.Screen name="AddCommentScreen" component={AddCommentScreen} options={{headerShown: false}} />
    </Stack.Navigator>
    </ProfileContext.Provider>
  )
}

export default MainNavigator

