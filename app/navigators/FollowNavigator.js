import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import FollowingScreen from "../screens/FollowingScreen";
import FollowerScreen from "../screens/FollowerScreen";
import { View, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Tab = createMaterialTopTabNavigator();
const FollowNavigator = ({route}) => {
  const { userId } = route.params ?? {}
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#000000' }}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: {
            backgroundColor: '#000000',
            borderBottomWidth: 0.5,
            borderBottomColor: '#2f3336',
            elevation: 0,
            shadowOpacity: 0,
          },
          tabBarLabelStyle: {
            fontSize: 15,
            fontWeight: 'bold',
            textTransform: 'none',
            marginTop: 0,
            marginBottom: 0,
          },
          tabBarActiveTintColor: '#ffffff',
          tabBarInactiveTintColor: '#71767b',
          tabBarIndicatorStyle: {
            backgroundColor: '#1d9bf0',
            height: 2,
          },
          tabBarContentContainerStyle: {
            alignItems: 'center',
          },
          tabBarItemStyle: {
            paddingVertical: 12,
          },
        }}
      >
        <Tab.Screen 
          name="Following" 
          component={FollowingScreen}
          initialParams={{ userId }}
        />
        <Tab.Screen 
          name="Followers" 
          component={FollowerScreen}
          initialParams={{ userId }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

export default FollowNavigator;
