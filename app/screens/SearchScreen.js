import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLazyQuery } from "@apollo/client/react";
import { SEARCH_USER } from "../graphql/queries";
import { useNavigation } from "@react-navigation/native";

const trendingData = [
  { id: 1, category: "Technology", topic: "React Native", posts: "125K posts" },
  { id: 2, category: "Programming", topic: "JavaScript", posts: "89K posts" },
  {
    id: 3,
    category: "Trending in Tech",
    topic: "AI Development",
    posts: "67K posts",
  },
  {
    id: 4,
    category: "Mobile Development",
    topic: "Flutter vs React Native",
    posts: "45K posts",
  },
  {
    id: 5,
    category: "Web Development",
    topic: "TypeScript",
    posts: "98K posts",
  },
  { id: 6, category: "Design", topic: "Dark Mode UI", posts: "34K posts" },
];

const recentSearches = [
  "React Native tutorials",
  "JavaScript best practices",
  "Mobile app development",
  "UI/UX design trends",
];

const SearchScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [search, { data, loading, error }] = useLazyQuery(SEARCH_USER);

  // Execute search when query changes
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim().length > 0) {
      search({
        variables: { query: query.trim() },
      });
    }
  };

  const renderTrendingItem = (item) => (
    <TouchableOpacity key={item.id} style={styles.trendingItem}>
      <View style={styles.trendingContent}>
        <Text style={styles.trendingCategory}>{item.category}</Text>
        <Text style={styles.trendingTopic}>{item.topic}</Text>
        <Text style={styles.trendingPosts}>{item.posts}</Text>
      </View>
      <TouchableOpacity style={styles.moreButton}>
        <Ionicons name="ellipsis-horizontal" size={16} color="#71767b" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderRecentSearch = (search, index) => (
    <TouchableOpacity key={index} style={styles.recentSearchItem}>
      <Ionicons
        name="time-outline"
        size={20}
        color="#71767b"
        style={styles.recentSearchIcon}
      />
      <Text style={styles.recentSearchText}>{search}</Text>
      <TouchableOpacity style={styles.removeButton}>
        <Ionicons name="close" size={16} color="#71767b" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderUserResult = (user) => {
    console.log("Rendering user:", user);
    return (
      <TouchableOpacity
        key={user._id}
        style={styles.userResultItem}
        onPress={() => {
          // console.log('TouchableOpacity pressed for user:', user._id)
          navigation.navigate("OuterTab", {
            screen: "HomeNav",
            params: { screen: "Profile", params: { userId: user._id } },
          });
        }}
        activeOpacity={0.8}
      >
        <View style={styles.userAvatar}>
          <Text style={styles.userInitial}>
            {user.name
              ? user.name[0].toUpperCase()
              : user.username[0].toUpperCase()}
          </Text>
        </View>
        <View style={styles.userInfo}>
          <View style={styles.userNames}>
            <Text style={styles.userName}>{user.name || user.username}</Text>
            <Text style={styles.userHandle}>@{user.username}</Text>
          </View>
          <Text style={styles.userEmail}>{user.email}</Text>
        </View>
      </TouchableOpacity>
    );
  };
  // console.log('Search data:', data)
  // console.log('Search loading:', loading)
  // console.log('Search error:', error)

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Search Header */}
      <View style={styles.searchHeader}>
        <View
          style={[
            styles.searchContainer,
            isSearchFocused && styles.searchContainerFocused,
          ]}
        >
          <Ionicons
            name="search"
            size={20}
            color="#71767b"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search people"
            placeholderTextColor="#71767b"
            value={searchQuery}
            onChangeText={handleSearch}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch("")}>
              <Ionicons name="close-circle" size={20} color="#71767b" />
            </TouchableOpacity>
          )}
        </View>
        {isSearchFocused && (
          <TouchableOpacity
            style={styles.searchButton}
            onPress={() => {
              if (searchQuery.trim().length > 0) {
                search({
                  variables: { query: searchQuery.trim() },
                });
              }
            }}
          >
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Results - Always show */}
        <View style={styles.section}>
          {loading && (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Searching...</Text>
            </View>
          )}

          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>Something went wrong</Text>
              <Text style={styles.errorSubtext}>Please try again</Text>
            </View>
          )}

          {!loading &&
            !error &&
            data &&
            data.searchUser &&
            data.searchUser.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>People</Text>
                {data.searchUser.map(renderUserResult)}
              </>
            )}

          {!loading &&
            !error &&
            searchQuery.length > 0 &&
            data &&
            data.searchUser &&
            data.searchUser.length === 0 && (
              <View style={styles.noResults}>
                <Text style={styles.noResultsText}>
                  No people found for "{searchQuery}"
                </Text>
                <Text style={styles.noResultsSubtext}>
                  Try searching for a different name or username
                </Text>
              </View>
            )}

          {!loading && !error && searchQuery.length === 0 && (
            <View style={styles.noResults}>
              <Text style={styles.noResultsText}>Search for people</Text>
              <Text style={styles.noResultsSubtext}>
                Enter a name or username to find users
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  searchHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2f3336",
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#202327",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchContainerFocused: {
    backgroundColor: "#000000",
    borderWidth: 1,
    borderColor: "#1d9bf0",
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    color: "#ffffff",
    fontSize: 16,
  },
  searchButton: {
    marginLeft: 12,
  },
  searchButtonText: {
    color: "#1d9bf0",
    fontSize: 16,
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  clearAllText: {
    color: "#1d9bf0",
    fontSize: 15,
  },
  trendingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2f3336",
  },
  trendingContent: {
    flex: 1,
  },
  trendingCategory: {
    color: "#71767b",
    fontSize: 13,
    marginBottom: 2,
  },
  trendingTopic: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 2,
  },
  trendingPosts: {
    color: "#71767b",
    fontSize: 13,
  },
  moreButton: {
    padding: 4,
  },
  recentSearchItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2f3336",
  },
  recentSearchIcon: {
    marginRight: 12,
  },
  recentSearchText: {
    flex: 1,
    color: "#ffffff",
    fontSize: 15,
  },
  removeButton: {
    padding: 4,
  },
  newsItem: {
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2f3336",
  },
  newsContent: {
    flex: 1,
  },
  newsCategory: {
    color: "#71767b",
    fontSize: 13,
    marginBottom: 2,
  },
  newsTitle: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 2,
  },
  newsPosts: {
    color: "#71767b",
    fontSize: 13,
  },
  showMoreButton: {
    paddingVertical: 16,
  },
  showMoreText: {
    color: "#1d9bf0",
    fontSize: 15,
  },
  noResults: {
    alignItems: "center",
    paddingVertical: 40,
  },
  noResultsText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  noResultsSubtext: {
    color: "#71767b",
    fontSize: 15,
  },
  loadingContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  loadingText: {
    color: "#71767b",
    fontSize: 16,
  },
  errorContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  errorText: {
    color: "#ff6b6b",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  errorSubtext: {
    color: "#71767b",
    fontSize: 14,
  },
  userResultItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2f3336",
    backgroundColor: "#000000",
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1d9bf0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  userInitial: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  userInfo: {
    flex: 1,
    marginRight: 12,
  },
  userNames: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  userName: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "bold",
    marginRight: 4,
  },
  userHandle: {
    color: "#71767b",
    fontSize: 15,
  },
  userBio: {
    color: "#ffffff",
    fontSize: 14,
    lineHeight: 18,
    marginTop: 2,
  },
  userEmail: {
    color: "#71767b",
    fontSize: 14,
    marginTop: 2,
  },
  userTouchable: {
    flexDirection: "row",
    alignItems: "flex-start",
    flex: 1,
    paddingVertical: 4,
  },
  followContainer: {
    justifyContent: "center",
  },
  followButtonSmall: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  followButtonSmallText: {
    color: "#000000",
    fontSize: 14,
    fontWeight: "bold",
  },
});
