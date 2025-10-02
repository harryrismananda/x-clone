import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  StatusBar 
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'

const PostDetailScreen = () => {
  const [replyText, setReplyText] = useState('')
  const [liked, setLiked] = useState(false)
  const [retweeted, setRetweeted] = useState(false)

  // Mock post data
  const post = {
    id: 1,
    username: 'johndoe',
    handle: '@johndoe',
    time: '2h',
    content: 'Just finished building an amazing React Native app! The development experience keeps getting better 🚀\n\nWhat are your favorite React Native libraries and tools?',
    likes: 42,
    retweets: 12,
    comments: 8,
    views: 1247
  }

  // Mock replies
  const replies = [
    {
      id: 1,
      username: 'techguru',
      handle: '@techguru',
      time: '1h',
      content: 'Love React Native! My go-to stack includes Expo, React Navigation, and React Query. What about you?',
      likes: 15,
      retweets: 3,
      comments: 2
    },
    {
      id: 2,
      username: 'mobileDev',
      handle: '@mobileDev',
      time: '45m',
      content: 'Great question! I\'ve been using Reanimated 3 for animations and it\'s incredible. The performance is amazing.',
      likes: 8,
      retweets: 1,
      comments: 1
    }
  ]

  const renderReply = (reply) => (
    <View key={reply.id} style={styles.replyContainer}>
      <View style={styles.replyHeader}>
        <View style={styles.profileImage}>
          <Text style={styles.profileInitial}>{reply.username[0].toUpperCase()}</Text>
        </View>
        <View style={styles.replyInfo}>
          <View style={styles.userInfo}>
            <Text style={styles.username}>{reply.username}</Text>
            <Text style={styles.handle}>{reply.handle}</Text>
            <Text style={styles.time}>·</Text>
            <Text style={styles.time}>{reply.time}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={16} color="#71767b" />
        </TouchableOpacity>
      </View>

      <View style={styles.replyContent}>
        <Text style={styles.replyText}>{reply.content}</Text>
      </View>

      <View style={styles.replyActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="chatbubble-outline" size={16} color="#71767b" />
          <Text style={styles.actionCount}>{reply.comments}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="repeat-outline" size={16} color="#71767b" />
          <Text style={styles.actionCount}>{reply.retweets}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="heart-outline" size={16} color="#71767b" />
          <Text style={styles.actionCount}>{reply.likes}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="share-outline" size={16} color="#71767b" />
        </TouchableOpacity>
      </View>
    </View>
  )

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Post</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Main Post */}
        <View style={styles.mainPost}>
          <View style={styles.postHeader}>
            <View style={styles.profileImage}>
              <Text style={styles.profileInitial}>{post.username[0].toUpperCase()}</Text>
            </View>
            <View style={styles.postInfo}>
              <Text style={styles.username}>{post.username}</Text>
              <Text style={styles.handle}>{post.handle}</Text>
            </View>
            <TouchableOpacity style={styles.moreButton}>
              <Ionicons name="ellipsis-horizontal" size={20} color="#71767b" />
            </TouchableOpacity>
          </View>

          <View style={styles.postContent}>
            <Text style={styles.postText}>{post.content}</Text>
          </View>

          <View style={styles.postMeta}>
            <Text style={styles.postTime}>2:15 PM · Oct 2, 2025</Text>
            <Text style={styles.postViews}>{post.views.toLocaleString()} Views</Text>
          </View>

          {/* Engagement Stats */}
          <View style={styles.engagementStats}>
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{post.retweets}</Text>
              <Text style={styles.statLabel}>Reposts</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{post.comments}</Text>
              <Text style={styles.statLabel}>Quotes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{post.likes}</Text>
              <Text style={styles.statLabel}>Likes</Text>
            </TouchableOpacity>
          </View>

          {/* Action Buttons */}
          <View style={styles.mainActions}>
            <TouchableOpacity style={styles.mainActionButton}>
              <Ionicons name="chatbubble-outline" size={20} color="#71767b" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.mainActionButton}
              onPress={() => setRetweeted(!retweeted)}
            >
              <Ionicons 
                name="repeat-outline" 
                size={20} 
                color={retweeted ? "#00ba7c" : "#71767b"} 
              />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.mainActionButton}
              onPress={() => setLiked(!liked)}
            >
              <Ionicons 
                name={liked ? "heart" : "heart-outline"} 
                size={20} 
                color={liked ? "#f91880" : "#71767b"} 
              />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.mainActionButton}>
              <Ionicons name="share-outline" size={20} color="#71767b" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Reply Input */}
        <View style={styles.replyInputContainer}>
          <View style={styles.profileImageSmall}>
            <Text style={styles.profileInitialSmall}>Y</Text>
          </View>
          <View style={styles.replyInputWrapper}>
            <TextInput
              style={styles.replyInput}
              placeholder="Post your reply"
              placeholderTextColor="#71767b"
              value={replyText}
              onChangeText={setReplyText}
              multiline
            />
            <TouchableOpacity 
              style={[styles.replyButton, replyText.length > 0 && styles.replyButtonActive]}
              disabled={replyText.length === 0}
            >
              <Text style={[styles.replyButtonText, replyText.length > 0 && styles.replyButtonTextActive]}>
                Reply
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Replies */}
        <View style={styles.repliesSection}>
          {replies.map(renderReply)}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default PostDetailScreen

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
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  mainPost: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1d9bf0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  profileInitial: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  postInfo: {
    flex: 1,
  },
  username: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  handle: {
    color: '#71767b',
    fontSize: 15,
  },
  moreButton: {
    padding: 8,
  },
  postContent: {
    marginBottom: 16,
  },
  postText: {
    color: '#ffffff',
    fontSize: 18,
    lineHeight: 24,
  },
  postMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  postTime: {
    color: '#71767b',
    fontSize: 15,
    marginRight: 8,
  },
  postViews: {
    color: '#71767b',
    fontSize: 15,
  },
  engagementStats: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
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
  mainActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
  },
  mainActionButton: {
    padding: 8,
  },
  replyInputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  profileImageSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1d9bf0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  profileInitialSmall: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  replyInputWrapper: {
    flex: 1,
  },
  replyInput: {
    color: '#ffffff',
    fontSize: 16,
    minHeight: 40,
    marginBottom: 12,
  },
  replyButton: {
    backgroundColor: '#0f4e78',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    alignSelf: 'flex-end',
  },
  replyButtonActive: {
    backgroundColor: '#1d9bf0',
  },
  replyButtonText: {
    color: '#8b98a5',
    fontSize: 15,
    fontWeight: 'bold',
  },
  replyButtonTextActive: {
    color: '#ffffff',
  },
  repliesSection: {
    paddingTop: 8,
  },
  replyContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  replyHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  replyInfo: {
    flex: 1,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  time: {
    color: '#71767b',
    fontSize: 15,
    marginRight: 4,
  },
  replyContent: {
    marginLeft: 52,
    marginBottom: 12,
  },
  replyText: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 20,
  },
  replyActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 52,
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
})