import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  StatusBar 
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'

const trendingData = [
  { id: 1, category: 'Technology', topic: 'React Native', posts: '125K posts' },
  { id: 2, category: 'Programming', topic: 'JavaScript', posts: '89K posts' },
  { id: 3, category: 'Trending in Tech', topic: 'AI Development', posts: '67K posts' },
  { id: 4, category: 'Mobile Development', topic: 'Flutter vs React Native', posts: '45K posts' },
  { id: 5, category: 'Web Development', topic: 'TypeScript', posts: '98K posts' },
  { id: 6, category: 'Design', topic: 'Dark Mode UI', posts: '34K posts' },
]

const recentSearches = [
  'React Native tutorials',
  'JavaScript best practices',
  'Mobile app development',
  'UI/UX design trends'
]

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)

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
  )

  const renderRecentSearch = (search, index) => (
    <TouchableOpacity key={index} style={styles.recentSearchItem}>
      <Ionicons name="time-outline" size={20} color="#71767b" style={styles.recentSearchIcon} />
      <Text style={styles.recentSearchText}>{search}</Text>
      <TouchableOpacity style={styles.removeButton}>
        <Ionicons name="close" size={16} color="#71767b" />
      </TouchableOpacity>
    </TouchableOpacity>
  )

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Search Header */}
      <View style={styles.searchHeader}>
        <View style={[styles.searchContainer, isSearchFocused && styles.searchContainerFocused]}>
          <Ionicons name="search" size={20} color="#71767b" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#71767b"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#71767b" />
            </TouchableOpacity>
          )}
        </View>
        {isSearchFocused && (
          <TouchableOpacity style={styles.cancelButton}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Recent Searches - Show when search is focused but no query */}
        {isSearchFocused && searchQuery.length === 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent</Text>
              <TouchableOpacity>
                <Text style={styles.clearAllText}>Clear all</Text>
              </TouchableOpacity>
            </View>
            {recentSearches.map(renderRecentSearch)}
          </View>
        )}

        {/* Trending Section - Show when not searching */}
        {!isSearchFocused && (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Trends for you</Text>
              {trendingData.map(renderTrendingItem)}
            </View>

            {/* What's Happening Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>What's happening</Text>
              
              <TouchableOpacity style={styles.newsItem}>
                <View style={styles.newsContent}>
                  <Text style={styles.newsCategory}>Technology · Trending</Text>
                  <Text style={styles.newsTitle}>React Native 0.74 Released</Text>
                  <Text style={styles.newsPosts}>Trending with React, Mobile Development</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.newsItem}>
                <View style={styles.newsContent}>
                  <Text style={styles.newsCategory}>Programming · 2 hours ago</Text>
                  <Text style={styles.newsTitle}>JavaScript Performance Tips</Text>
                  <Text style={styles.newsPosts}>15.2K posts</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.showMoreButton}>
                <Text style={styles.showMoreText}>Show more</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* Search Results - Show when there's a query */}
        {searchQuery.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Search results for "{searchQuery}"</Text>
            <View style={styles.noResults}>
              <Text style={styles.noResultsText}>No results found</Text>
              <Text style={styles.noResultsSubtext}>Try searching for something else</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

export default SearchScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202327',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchContainerFocused: {
    backgroundColor: '#000000',
    borderWidth: 1,
    borderColor: '#1d9bf0',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 16,
  },
  cancelButton: {
    marginLeft: 12,
  },
  cancelText: {
    color: '#1d9bf0',
    fontSize: 16,
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  clearAllText: {
    color: '#1d9bf0',
    fontSize: 15,
  },
  trendingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  trendingContent: {
    flex: 1,
  },
  trendingCategory: {
    color: '#71767b',
    fontSize: 13,
    marginBottom: 2,
  },
  trendingTopic: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  trendingPosts: {
    color: '#71767b',
    fontSize: 13,
  },
  moreButton: {
    padding: 4,
  },
  recentSearchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  recentSearchIcon: {
    marginRight: 12,
  },
  recentSearchText: {
    flex: 1,
    color: '#ffffff',
    fontSize: 15,
  },
  removeButton: {
    padding: 4,
  },
  newsItem: {
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  newsContent: {
    flex: 1,
  },
  newsCategory: {
    color: '#71767b',
    fontSize: 13,
    marginBottom: 2,
  },
  newsTitle: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  newsPosts: {
    color: '#71767b',
    fontSize: 13,
  },
  showMoreButton: {
    paddingVertical: 16,
  },
  showMoreText: {
    color: '#1d9bf0',
    fontSize: 15,
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noResultsText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  noResultsSubtext: {
    color: '#71767b',
    fontSize: 15,
  },
})