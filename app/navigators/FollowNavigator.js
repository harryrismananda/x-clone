import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import FollowingScreen from "../screens/FollowingScreen";
import FollowerScreen from "../screens/FollowerScreen";

const Tab = createMaterialTopTabNavigator();
const FollowNavigator = ({route}) => {
  const { userId } = route.params ?? {}
  return (
    <Tab.Navigator>
      <Tab.Screen name="Following" component={FollowingScreen}
      initialParams={{ userId }}
      />
      <Tab.Screen name="Followers" component={FollowerScreen}
      initialParams={{ userId }}
      />
    </Tab.Navigator>
  );
};

export default FollowNavigator;
