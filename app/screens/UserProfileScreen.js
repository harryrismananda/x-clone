import { useContext, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useQuery, useMutation } from "@apollo/client/react";
import ProfileContext from "../contexts/ProfileContext";
import { useNavigation } from "@react-navigation/native";
import { USER_POST } from "../graphql/queries";
import { LIKE, UNLIKE } from "../graphql/mutations";
import { formatTimeAgo } from "../helpers/helper";

const { width } = Dimensions.get("window");

const UserProfileScreen = () => {
  const { data, loading, error } = useQuery(USER_POST);
  const profileData = useContext(ProfileContext);
  const navigation = useNavigation();
  const [like] = useMutation(LIKE, {
    refetchQueries: [{ query: USER_POST }],
  });
  const [unlike] = useMutation(UNLIKE, {
    refetchQueries: [{ query: USER_POST }],
  });
  const [activeTab, setActiveTab] = useState("posts");
  const [isFollowing, setIsFollowing] = useState(false);

  const user = {
    username: profileData.getUserProfile?.username,
    name: profileData.getUserProfile?.name,
    handle: `@${profileData.getUserProfile?.username}`,
    bio: "React Native Developer | Coffee Lover | Tech Enthusiast ☕️✨",
    location: "Jakarta, Indonesia",
    website: "harryrismananda.site",
    joinDate: "March 2020",
    following: profileData.getUserProfile?.followingData.length,
    followers: profileData.getUserProfile?.followersData.length,
  };

  // Use real posts data from GraphQL query
  const posts = data?.getUserPost || [];

  const isPostLiked = (post) => {
    return (
      post.likes?.some(
        (like) => like.username === profileData.getUserProfile?.username
      ) || false
    );
  };

  const handleLikeToggle = async (post, e) => {
    e.stopPropagation();
    try {
      if (isPostLiked(post)) {
        await unlike({ variables: { postId: post._id } });
      } else {
        await like({ variables: { postId: post._id } });
      }
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  };

  const renderPost = ({ item }) => (
    <View style={styles.postContainer}>
      <View style={styles.tweetLayout}>
        {/* Left Side - Profile Image */}
        <View style={styles.profileSection}>
          <View style={styles.postProfileImage}>
            <Text style={styles.postProfileInitial}>
              {item.author.name[0].toUpperCase()}
            </Text>
          </View>
        </View>

        {/* Right Side - Post Content */}
        <TouchableOpacity
          style={styles.contentSection}
          onPress={() => {
            navigation.navigate("OuterTab", {
              screen: "HomeNav",
              params: {
                screen: "PostDetail",
                params: {
                  postId: item._id,
                },
              },
            });
          }}
          activeOpacity={0.95}
        >
          {/* User Info Header */}
          <View style={styles.postHeader}>
            <View style={styles.postInfo}>
              <View style={styles.userInfo}>
                <Text style={styles.username}>{item.author.username}</Text>
                <Text style={styles.handle}>@{item.author.username}</Text>
                <Text style={styles.time}>·</Text>
                <Text style={styles.time}>{formatTimeAgo(item.createdAt)}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.moreButton}
              onPress={(e) => {
                e.stopPropagation();
                // Handle more actions
              }}
            >
              <Ionicons name="ellipsis-horizontal" size={16} color="#71767b" />
            </TouchableOpacity>
          </View>

          {/* Post Content */}
          <View style={styles.postContent}>
            <Text style={styles.postText}>{item.content}</Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.postActions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={(e) => {
                e.stopPropagation();
                navigation.navigate("AddCommentScreen", { postId: item._id });
              }}
            >
              <Ionicons name="chatbubble-outline" size={16} color="#71767b" />
              <Text style={styles.actionCount}>{item.comments.length}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={(e) => {
                e.stopPropagation();
                // Handle retweet action
              }}
            >
              <Ionicons name="repeat-outline" size={16} color="#71767b" />
              <Text style={styles.actionCount}>0</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={(e) => handleLikeToggle(item, e)}
            >
              <Ionicons
                name={isPostLiked(item) ? "heart" : "heart-outline"}
                size={16}
                color={isPostLiked(item) ? "#f91880" : "#71767b"}
              />
              <Text style={styles.actionCount}>{item.likes.length}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={(e) => {
                e.stopPropagation();
                // Handle share action
              }}
            >
              <Ionicons name="share-outline" size={16} color="#71767b" />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "posts":
        if (loading) {
          return (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>Loading posts...</Text>
            </View>
          );
        }

        if (posts.length === 0) {
          return (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No posts yet</Text>
            </View>
          );
        }

        return (
          <FlatList
            data={posts}
            renderItem={renderPost}
            keyExtractor={(item) => item._id}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
          />
        );
      case "replies":
        return (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No replies yet</Text>
          </View>
        );
      case "media":
        return (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No media yet</Text>
          </View>
        );
      case "likes":
        return (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No likes yet</Text>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{user.username}</Text>
          <Text style={styles.headerSubtitle}>{posts.length} posts</Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={20} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Cover Image Area */}
        <View style={styles.coverImage} />

        {/* Profile Section */}
        <View style={styles.profileSection}>
          {/* Profile Image */}
          <View style={styles.profileImageContainer}>
            <View style={styles.profileImage}>
              <Text style={styles.profileInitial}>
                {user.username[0].toUpperCase()}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="ellipsis-horizontal" size={20} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="mail-outline" size={20} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons
                name="notifications-outline"
                size={20}
                color="#ffffff"
              />
            </TouchableOpacity>
          </View>

          {/* User Info */}
          <View style={styles.userInfo}>
            <Text style={styles.displayName}>{user.username}</Text>
            <Text style={styles.handle}>{user.handle}</Text>
          </View>

          {/* Bio */}
          <Text style={styles.bio}>{user.bio}</Text>

          {/* Details */}
          <View style={styles.detailsContainer}>
            <View style={styles.detailItem}>
              <Ionicons name="location-outline" size={16} color="#71767b" />
              <Text style={styles.detailText}>{user.location}</Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="link-outline" size={16} color="#71767b" />
              <Text style={styles.linkText}>{user.website}</Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="calendar-outline" size={16} color="#71767b" />
              <Text style={styles.detailText}>{user.joinDate}</Text>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <TouchableOpacity style={styles.statItem}
            onPress={() => {
              navigation.navigate("OuterTab", {
                screen: "HomeNav",
                params: {
                  screen: "FollowNavigator", 
                  params:{
                    screen:"Following",
                  },
                  userId: profileData.getUserProfile._id
                }
              });
            }}
            >
              <Text style={styles.statNumber}>
                {user.following.toLocaleString()}
              </Text>
              <Text style={styles.statLabel}>Following</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.statItem}
            onPress={() => {
              navigation.navigate("OuterTab", {
                screen: "HomeNav",
                params: {
                  screen: "FollowNavigator", 
                  params:{
                    screen:"Followers",
                  },
                  userId: profileData.getUserProfile._id
                }
              });
            }}
            >
              <Text style={styles.statNumber}>
                {user.followers.toLocaleString()}
              </Text>
              <Text style={styles.statLabel}>Followers</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {["posts", "replies", "media", "likes"].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        <View style={styles.tabContent}>{renderTabContent()}</View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("CreatePostScreen")}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={24} color="#ffffff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default UserProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2f3336",
  },
  backButton: {
    marginRight: 20,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "#71767b",
    fontSize: 13,
  },
  moreButton: {
    padding: 4,
  },
  content: {
    flex: 1,
  },
  coverImage: {
    height: 200,
    backgroundColor: "#333639",
  },
  profileSection: {
    paddingHorizontal: 16,
  },
  profileImageContainer: {
    marginTop: -35,
    marginBottom: 12,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#1d9bf0",
    borderWidth: 4,
    borderColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
  },
  profileInitial: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 12,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#536471",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  followButton: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginLeft: 8,
  },
  followingButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#536471",
  },
  followButtonText: {
    color: "#000000",
    fontSize: 15,
    fontWeight: "bold",
  },
  followingButtonText: {
    color: "#ffffff",
  },
  userInfo: {
    marginBottom: 12,
  },
  displayName: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
    marginRight: 10,
  },
  handle: {
    color: "#71767b",
    fontSize: 15,
  },
  bio: {
    color: "#ffffff",
    fontSize: 15,
    lineHeight: 20,
    marginBottom: 12,
  },
  detailsContainer: {
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  detailText: {
    color: "#71767b",
    fontSize: 15,
    marginLeft: 4,
  },
  linkText: {
    color: "#1d9bf0",
    fontSize: 15,
    marginLeft: 4,
  },
  statsContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
  },
  statNumber: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "bold",
    marginRight: 4,
  },
  statLabel: {
    color: "#71767b",
    fontSize: 15,
  },
  tabsContainer: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderBottomColor: "#2f3336",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 16,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#1d9bf0",
  },
  tabText: {
    color: "#71767b",
    fontSize: 15,
    fontWeight: "500",
  },
  activeTabText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  tabContent: {
    paddingTop: 8,
  },
  postContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2f3336",
  },
  tweetLayout: {
    flexDirection: "row",
  },
  profileSection: {
    marginRight: 12,
  },
  postProfileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1DA1F2",
    justifyContent: "center",
    alignItems: "center",
  },
  postProfileInitial: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  contentSection: {
    flex: 1,
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  postInfo: {
    flex: 1,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  username: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "bold",
    marginRight: 4,
  },
  handle: {
    color: "#71767b",
    fontSize: 15,
    marginRight: 4,
  },
  time: {
    color: "#71767b",
    fontSize: 15,
    marginRight: 4,
  },
  moreButton: {
    padding: 4,
  },
  postContent: {
    marginBottom: 8,
  },
  postText: {
    color: "#ffffff",
    fontSize: 15,
    lineHeight: 20,
  },
  postMeta: {
    marginBottom: 12,
  },
  postTime: {
    color: "#71767b",
    fontSize: 15,
  },
  postActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginRight: 32,
    paddingTop: 4,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionCount: {
    color: "#71767b",
    fontSize: 13,
    marginLeft: 8,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyStateText: {
    color: "#71767b",
    fontSize: 16,
  },
  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#1DA1F2",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
});
