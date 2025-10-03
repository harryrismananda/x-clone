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
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ProfileContext from "../contexts/ProfileContext";
import { useApolloClient } from "@apollo/client/react";
const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  const { setIsLoggedIn } = useContext(AuthContext);
  const profileData = useContext(ProfileContext);
  const client = useApolloClient();
  // console.log(profileData);
  const handleLogout = async () => {
    await SecureStore.deleteItemAsync("access_token");
    await client.clearStore();
    setIsLoggedIn(false);
  };
  return (
    <DrawerContentScrollView
      {...props}
      style={styles.drawerContainer}
      contentContainerStyle={styles.drawerContent}
    >
      {/* Profile Header */}
      <View style={styles.profileHeader}>
         <TouchableOpacity
          onPress={() => {
            props.navigation.navigate("OuterTab", {screen:"HomeNav",
              params:{
                screen:"UserProfile"
              }
            })
          }}
          > 
        <View style={styles.profileImage}>
          <Text style={styles.profileInitial}>
            {profileData.getUserProfile.username[0].toUpperCase()}
          </Text>
        </View>
        </TouchableOpacity>
        <View style={styles.profileInfo}>
          <TouchableOpacity
          onPress={() => {
            props.navigation.navigate("OuterTab", {screen:"HomeNav",
              params:{
                screen:"UserProfile"
              }
            })
          }}
          > 
          <Text style={styles.profileName}>
            {profileData.getUserProfile.name}
          </Text>
          <Text style={styles.profileHandle}>
            @{profileData.getUserProfile.username}
          </Text>
          </TouchableOpacity>
          {/* Followers Stats */}
          <View style={styles.statsContainer}>
            <TouchableOpacity
            onPress={() => {
              props.navigation.navigate("OuterTab", {
                screen: "HomeNav",
                params: {
                  screen: "FollowNavigator", 
                  params:{
                    screen:"Following",
                  },
                  userId: profileData.getUserProfile._id
                }
              });
            }}> 
            <Text style={styles.statsText}>
              <Text style={styles.statsNumber}>
                {profileData.getUserProfile.followingData.length}
              </Text>
              <Text style={styles.statsLabel}> Following</Text>
            </Text>
            </TouchableOpacity>
            <TouchableOpacity
            onPress={() => {
              props.navigation.navigate("OuterTab", {
                screen: "HomeNav",
                params: {
                  screen: "FollowNavigator", 
                  params:{
                    screen:"Followers",
                  },
                  userId: profileData.getUserProfile._id
                }
              });
            }}> 
            <Text style={styles.statsText}>
              <Text style={styles.statsNumber}>
                {profileData.getUserProfile.followersData.length}
              </Text>
              <Text style={styles.statsLabel}> Followers</Text>
            </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menuItems}>
        <DrawerItem
          label="Profile"
          labelStyle={styles.drawerItemLabel}
          icon={({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          )}
          onPress={() => {
            props.navigation.navigate("OuterTab", {screen:"HomeNav",
              params:{
                screen:"UserProfile"
              }
            })
          }}
          activeBackgroundColor="rgba(29, 155, 240, 0.1)"
          activeTintColor="#1d9bf0"
          inactiveTintColor="#ffffff"
        />

        <DrawerItem
          label="Lists"
          labelStyle={styles.drawerItemLabel}
          icon={({ color, size }) => (
            <Ionicons name="list-outline" size={size} color={color} />
          )}
          activeBackgroundColor="rgba(29, 155, 240, 0.1)"
          activeTintColor="#1d9bf0"
          inactiveTintColor="#ffffff"
        />

        <DrawerItem
          label="Communities"
          labelStyle={styles.drawerItemLabel}
          icon={({ color, size }) => (
            <Ionicons name="people-outline" size={size} color={color} />
          )}
          activeBackgroundColor="rgba(29, 155, 240, 0.1)"
          activeTintColor="#1d9bf0"
          inactiveTintColor="#ffffff"
        />

        <DrawerItem
          label="Bookmarks"
          labelStyle={styles.drawerItemLabel}
          icon={({ color, size }) => (
            <Ionicons name="bookmark-outline" size={size} color={color} />
          )}
          activeBackgroundColor="rgba(29, 155, 240, 0.1)"
          activeTintColor="#1d9bf0"
          inactiveTintColor="#ffffff"
        />

        <DrawerItem
          label="Settings and privacy"
          labelStyle={styles.drawerItemLabel}
          icon={({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          )}
          activeBackgroundColor="rgba(29, 155, 240, 0.1)"
          activeTintColor="#1d9bf0"
          inactiveTintColor="#ffffff"
        />

        <DrawerItem
          label="Help Center"
          labelStyle={styles.drawerItemLabel}
          icon={({ color, size }) => (
            <Ionicons name="help-circle-outline" size={size} color={color} />
          )}
          activeBackgroundColor="rgba(29, 155, 240, 0.1)"
          activeTintColor="#1d9bf0"
          inactiveTintColor="#ffffff"
        />

        <View style={styles.divider} />

        <DrawerItem
          label="Logout"
          labelStyle={styles.drawerItemLabel}
          icon={({ color, size }) => (
            <Ionicons name="log-out-outline" size={size} color={color} />
          )}
          onPress={() => {
            handleLogout();
          }}
          activeBackgroundColor="rgba(244, 33, 46, 0.1)"
          activeTintColor="#f4212e"
          inactiveTintColor="#ffffff"
        />
      </View>
    </DrawerContentScrollView>
  );
};

const SideBarNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerStyle: {
          backgroundColor: "#000000",
          width: 280,
        },
        headerStyle: {
          backgroundColor: "#000000",
          borderBottomWidth: 0.5,
          borderBottomColor: "#2f3336",
        },
        headerTintColor: "#ffffff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
        sceneContainerStyle: {
          backgroundColor: "#000000",
        },
      }}
    >
      {/* <Drawer.Screen name="MainNavigator" component={MainNavigator} /> */}
      <Drawer.Screen
        name="MainTabNavigator"
        component={MainTabNavigator}
        options={{
          headerShown: false,
        }}
      />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerContainer: {
    backgroundColor: "#000000",
  },
  drawerContent: {
    paddingTop: 20,
  },
  profileHeader: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2f3336",
    marginTop: 20,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1d9bf0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  profileInitial: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  profileInfo: {
    marginBottom: 12,
  },
  profileName: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 2,
  },
  profileHandle: {
    color: "#71767b",
    fontSize: 15,
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 0,
    paddingBottom: 20,
    paddingTop: 10,
    margin: 5,
  },
  statsText: {
    marginRight: 20,
  },
  statsNumber: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "bold",
  },
  statsLabel: {
    color: "#71767b",
    fontSize: 15,
  },
  menuItems: {
    paddingTop: 8,
  },
  drawerItemLabel: {
    fontSize: 15,
    fontWeight: "400",
    marginLeft: 20,
  },
  divider: {
    height: 0.5,
    backgroundColor: "#2f3336",
    marginVertical: 8,
    marginHorizontal: 16,
  },
});

export default SideBarNavigator;
