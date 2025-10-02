import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar,
  Dimensions 
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'

const { width } = Dimensions.get('window')

const ProfileScreen = () => {
  const [activeTab, setActiveTab] = useState('posts')
  const [isFollowing, setIsFollowing] = useState(false)

  // Mock user data
  const user = {
    username: 'johndoe',
    handle: '@johndoe',
    bio: 'Full-stack developer passionate about React Native and mobile development. Building the future one app at a time 🚀',
    location: 'San Francisco, CA',
    website: 'johndoe.dev',
    joinDate: 'Joined October 2020',
    following: 387,
    followers: 1247,
    posts: 423
  }

  // Mock posts data
  const posts = [
    {
      id: 1,
      content: 'Just shipped a new feature in our React Native app! The team worked really hard on this one. Excited to see how users respond 🎉',
      time: '2h',
      likes: 42,
      retweets: 12,
      comments: 8
    },
    {
      id: 2,
      content: 'Pro tip: Always use TypeScript for React Native projects. The type safety alone will save you hours of debugging time.',
      time: '1d',
      likes: 128,
      retweets: 34,
      comments: 25
    },
    {
      id: 3,
      content: 'Working on some exciting new animations with Reanimated 3. The performance improvements are incredible!',
      time: '2d',
      likes: 89,
      retweets: 21,
      comments: 15
    }
  ]

  const renderPost = (post) => (
    <View key={post.id} style={styles.postContainer}>
      <View style={styles.postContent}>
        <Text style={styles.postText}>{post.content}</Text>
      </View>
      
      <View style={styles.postMeta}>
        <Text style={styles.postTime}>{post.time}</Text>
      </View>

      <View style={styles.postActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="chatbubble-outline" size={16} color="#71767b" />
          <Text style={styles.actionCount}>{post.comments}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="repeat-outline" size={16} color="#71767b" />
          <Text style={styles.actionCount}>{post.retweets}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="heart-outline" size={16} color="#71767b" />
          <Text style={styles.actionCount}>{post.likes}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="share-outline" size={16} color="#71767b" />
        </TouchableOpacity>
      </View>
    </View>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'posts':
        return posts.map(renderPost)
      case 'replies':
        return (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No replies yet</Text>
          </View>
        )
      case 'media':
        return (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No media yet</Text>
          </View>
        )
      case 'likes':
        return (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No likes yet</Text>
          </View>
        )
      default:
        return null
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{user.username}</Text>
          <Text style={styles.headerSubtitle}>{user.posts} posts</Text>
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
              <Text style={styles.profileInitial}>{user.username[0].toUpperCase()}</Text>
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
              <Ionicons name="notifications-outline" size={20} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.followButton, isFollowing && styles.followingButton]}
              onPress={() => setIsFollowing(!isFollowing)}
            >
              <Text style={[styles.followButtonText, isFollowing && styles.followingButtonText]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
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
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{user.following.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{user.followers.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {['posts', 'replies', 'media', 'likes'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        <View style={styles.tabContent}>
          {renderTabContent()}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  backButton: {
    marginRight: 20,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#71767b',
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
    backgroundColor: '#333639',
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
    backgroundColor: '#1d9bf0',
    borderWidth: 4,
    borderColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#536471',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  followButton: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginLeft: 8,
  },
  followingButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#536471',
  },
  followButtonText: {
    color: '#000000',
    fontSize: 15,
    fontWeight: 'bold',
  },
  followingButtonText: {
    color: '#ffffff',
  },
  userInfo: {
    marginBottom: 12,
  },
  displayName: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  handle: {
    color: '#71767b',
    fontSize: 15,
  },
  bio: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 20,
    marginBottom: 12,
  },
  detailsContainer: {
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  detailText: {
    color: '#71767b',
    fontSize: 15,
    marginLeft: 4,
  },
  linkText: {
    color: '#1d9bf0',
    fontSize: 15,
    marginLeft: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  statNumber: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
    marginRight: 4,
  },
  statLabel: {
    color: '#71767b',
    fontSize: 15,
  },
  tabsContainer: {
    flexDirection: 'row',
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#1d9bf0',
  },
  tabText: {
    color: '#71767b',
    fontSize: 15,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  tabContent: {
    paddingTop: 8,
  },
  postContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  postContent: {
    marginBottom: 8,
  },
  postText: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 20,
  },
  postMeta: {
    marginBottom: 12,
  },
  postTime: {
    color: '#71767b',
    fontSize: 15,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginRight: 32,
    paddingTop: 4,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionCount: {
    color: '#71767b',
    fontSize: 13,
    marginLeft: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    color: '#71767b',
    fontSize: 16,
  },
})