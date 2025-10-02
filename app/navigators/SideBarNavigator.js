import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from "@react-navigation/drawer";
import MainTabNavigator from "./MainTabNavigator";
import * as SecureStore from "expo-secure-store";
import { useContext } from "react";
import AuthContext from "../contexts/AuthContext";
const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  const { setIsLoggedIn } = useContext(AuthContext);
  const handleLogout = async () => {
    await SecureStore.deleteItemAsync("access_token");
    setIsLoggedIn(false);
  };
  return (
    <DrawerContentScrollView {...props}>
      <DrawerItemList {...props} />
      <DrawerItem label="John Doe" />
      <DrawerItem
        label="Profile"
        onPress={() => {
          props.navigation.navigate("ProfileScreen");
        }}
      />
      <DrawerItem label="Communities" />
      <DrawerItem
        label="Logout"
        onPress={() => {
          handleLogout();
        }}
      />
    </DrawerContentScrollView>
  );
};

const SideBarNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      {/* <Drawer.Screen name="MainNavigator" component={MainNavigator} /> */}
      <Drawer.Screen name="MainTabNavigator" component={MainTabNavigator} />
    </Drawer.Navigator>
  );
};

export default SideBarNavigator;
