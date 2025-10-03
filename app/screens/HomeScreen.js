import { SafeAreaView } from "react-native-safe-area-context";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Button,
  Pressable,
  FlatList,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import ProfileContext from "../contexts/ProfileContext";

const POSTS = gql`
  query GetPosts {
    getPosts {
      _id
      author {
        username
        _id
        name
      }
      authorId
      comments {
        username
        createdAt
        content
      }
      content
      createdAt
      imgUrl
      likes {
        username
      }
      tags
    }
  }
`;

const LIKE = gql`
mutation AddLike($postId: ID) {
  addLike(postId: $postId)
}
`

const UNLIKE = gql`
mutation Unlike($postId: ID) {
  unlike(postId: $postId)
}`

const { width } = Dimensions.get("window");

const HomeScreen = () => {
  const { data, loading, error } = useQuery(POSTS);
  const [like, {data:likeData, loading:likeLoading, error:likeError}] = useMutation(LIKE, {
    refetchQueries: [{query: POSTS}] 
  })
  const [unlike, {data:unlikeData, loading:unlikeLoading, error:unlikeError}] = useMutation(UNLIKE, {
    refetchQueries: [{query: POSTS}] 
  })
  const profileData = useContext(ProfileContext)
  // console.log(data);
  const navigation = useNavigation();
  
  const handleLike = (postId) => {
    like({variables:
      {postId}
    })
  }
  
  const handleUnlike = (postId) => {
    unlike({variables:
      {postId}
    })
  }

  // Check if current user has liked the post
  const isPostLiked = (post) => {
    return post.likes.some(like => like.username === profileData.getUserProfile.username);
  }

  // Handle like/unlike toggle
  const handleLikeToggle = (post) => {
    if (isPostLiked(post)) {
      handleUnlike(post._id);
    } else {
      handleLike(post._id);
    }
  }

  // Format time from createdAt to relative time
  const formatTimeAgo = (createdAt) => {
    try {
      const now = new Date();
      const postTime = new Date(createdAt);
      
      // Check if the date is valid
      if (isNaN(postTime.getTime())) {
        return 'Invalid date';
      }
      
      const diffInMs = now - postTime;
      
      // Handle future dates or negative differences
      if (diffInMs < 0) {
        return 'now';
      }
      
      const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
      const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
      const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

      if (diffInMinutes < 1) {
        return 'now';
      } else if (diffInMinutes < 60) {
        return `${diffInMinutes}m`;
      } else if (diffInHours < 24) {
        return `${diffInHours}h`;
      } else if (diffInDays < 7) {
        return `${diffInDays}d`;
      } else {
        // For posts older than a week, show the date in Indonesian format
        return postTime.toLocaleDateString('id-ID', { 
          day: 'numeric',
          month: 'short'
        });
      }
    } catch (error) {
      console.log('Error formatting date:', error);
      return 'Invalid date';
    }
  }

  if (loading)
    return (
      <View>
        <Text>loading....</Text>
      </View>
    );
  if (error)
    return (
      <View>
        <Text>error....</Text>
      </View>
    );
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.openDrawer()}
        >
          <View style={styles.headerProfileImage}>
            <Text style={styles.headerProfileInitial}>{profileData.getUserProfile.username[0].toUpperCase()}</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>𝕏</Text>
        </View>
        <View style={styles.headerRight} />
      </View>

      <FlatList
        data={data.getPosts}
        renderItem={({ item }) => {
          return (
            <View key={item._id} style={styles.tweetContainer}>
              <View style={styles.tweetLayout}>
                {/* Left Side - Profile Image */}
                <View style={styles.profileSection}>
                  <View style={styles.profileImage}>
                    <Text style={styles.profileInitial}>
                      {item.author.name[0].toUpperCase()}
                    </Text>
                  </View>
                </View>

                {/* Right Side - Everything Else */}
                <TouchableOpacity
                  style={styles.contentSection}
                  onPress={() => {
                    navigation.navigate("PostDetailScreen", {
                      postId: item._id,
                    });
                  }}
                  activeOpacity={0.95}
                >
                  {/* User Info Header */}
                  <View style={styles.tweetHeader}>
                    <View style={styles.tweetInfo}>
                      <View style={styles.userInfo}>
                        <Text style={styles.username}>
                          {item.author.username}
                        </Text>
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
                      <Ionicons
                        name="ellipsis-horizontal"
                        size={16}
                        color="#71767b"
                      />
                    </TouchableOpacity>
                  </View>

                  {/* Tweet Content */}
                  <View style={styles.tweetContent}>
                    <Text style={styles.tweetText}>{item.content}</Text>
                  </View>

                  {/* Action Buttons */}
                  <View style={styles.tweetActions}>
                    <TouchableOpacity 
                      style={styles.actionButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        navigation.navigate("AddCommentScreen")
                      }}
                    >
                      <Ionicons
                        name="chatbubble-outline"
                        size={16}
                        color="#71767b"
                      />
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
                      onPress={(e) => {
                        e.stopPropagation();
                        handleLikeToggle(item)
                      }}
                    >
                      <Ionicons 
                        name={isPostLiked(item) ? "heart" : "heart-outline"} 
                        size={16} 
                        color={isPostLiked(item) ? "#f91880" : "#71767b"} 
                      />
                      <Text style={[
                        styles.actionCount,
                        isPostLiked(item) && styles.likedCount
                      ]}>
                        {item.likes.length}
                      </Text>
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
        }}
        keyExtractor={(item) => item._id}
      />

      {/* Floating Tweet Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => {
          navigation.navigate("CreatePostScreen");
        }}
      >
        <Ionicons name="add" size={28} color="#ffffff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2f3336",
  },
  profileButton: {
    width: 32,
    height: 32,
  },
  headerProfileImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#1d9bf0",
    justifyContent: "center",
    alignItems: "center",
  },
  headerProfileInitial: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "bold",
  },
  logoContainer: {
    flex: 1,
    alignItems: "center",
  },
  logoText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  headerRight: {
    width: 32,
    height: 32,
  },
  feedContainer: {
    flex: 1,
  },
  tweetContainer: {
    backgroundColor: "#000000",
    borderBottomWidth: 0.5,
    borderBottomColor: "#2f3336",
  },
  tweetLayout: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  profileSection: {
    marginRight: 12,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1d9bf0",
    justifyContent: "center",
    alignItems: "center",
  },
  profileInitial: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  contentSection: {
    flex: 1,
  },
  tweetHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  tweetInfo: {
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
  moreIcon: {
    color: "#71767b",
    fontSize: 16,
  },
  tweetContent: {
    marginBottom: 12,
  },
  tweetText: {
    color: "#ffffff",
    fontSize: 15,
    lineHeight: 20,
  },
  tweetActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginRight: 32,
    paddingTop: 4,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  actionCount: {
    color: "#71767b",
    fontSize: 13,
    marginLeft: 8,
  },
  likedCount: {
    color: "#f91880",
  },
  floatingButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#1d9bf0",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
