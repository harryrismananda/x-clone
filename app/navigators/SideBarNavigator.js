import { createDrawerNavigator, DrawerContentScrollView, DrawerItem, DrawerItemList } from '@react-navigation/drawer';
import MainTabNavigator from './MainTabNavigator';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
 
  return (
  <DrawerContentScrollView {...props}> 
    <DrawerItemList {...props} /> 
      <DrawerItem
      label="John Doe" />
      <DrawerItem
      label="Profile"
      onPress={() => {
        props.navigation.navigate("ProfileScreen")
      }} 
      />
      <DrawerItem
      label="Communities" />
  </DrawerContentScrollView>
 )
}


const SideBarNavigator = () => {
  return (
    <Drawer.Navigator
    drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      {/* <Drawer.Screen name="MainNavigator" component={MainNavigator} /> */}
      <Drawer.Screen name="MainTabNavigator" component={MainTabNavigator} />
    </Drawer.Navigator>
  )
}

export default SideBarNavigator