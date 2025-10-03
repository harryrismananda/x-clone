import React, { useContext, useState } from 'react'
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
import { useNavigation } from '@react-navigation/native'
import { useMutation, useQuery } from '@apollo/client/react'
import { COMMENT } from '../graphql/mutations'
import { GET_POST_DETAIL } from '../graphql/queries'
import ProfileContext from '../contexts/ProfileContext'

const AddCommentScreen = ({route}) => {
  const profileData = useContext(ProfileContext)
  const navigation = useNavigation()
  const {postId} = route.params || {}
  const {data: postData, loading:postLoading, error:postError} = useQuery(GET_POST_DETAIL, {
    variables: {postId}
  });
  const [addComment, {data, loading, error}] = useMutation(COMMENT, {
    refetchQueries: [{query: GET_POST_DETAIL, variables: {postId}}],
    onCompleted: () => {
      navigation.goBack()
    }
  })
  const [commentText, setCommentText] = useState('')
  const [isPosting, setIsPosting] = useState(false)
  
  const MAX_CHARACTERS = 280
  const charactersLeft = MAX_CHARACTERS - commentText.length
  const isOverLimit = charactersLeft < 0
  const canPost = commentText.trim().length > 0 && !isOverLimit

  const handlePost = async () => {
    if (!canPost || !postId) return
    
    setIsPosting(true)
    
    try {
      await addComment({
        variables: {
          newComment: {
            postId: postId,
            content: commentText.trim()
          }
        }
      })
      setCommentText('')
    } catch (error) {
      console.error('Error adding comment:', error)
      setIsPosting(false)
    }
  }

  const getCharacterCountColor = () => {
    if (charactersLeft < 0) return '#f4212e'
    if (charactersLeft <= 20) return '#ffad1f'
    return '#71767b'
  }

  const getCircleProgress = () => {
    const progress = commentText.length / MAX_CHARACTERS
    return Math.min(progress, 1)
  }

  // Use real post data from GraphQL query
  const originalPost = postData?.getPostById ? {
    username: postData.getPostById.author.username,
    handle: `@${postData.getPostById.author.username}`,
    time: new Date(postData.getPostById.createdAt).toLocaleDateString(),
    content: postData.getPostById.content
  } : null

  if (postLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000000" />
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Text style={{color: '#ffffff'}}>Loading post...</Text>
        </View>
      </SafeAreaView>
    )
  }

  if (!originalPost) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000000" />
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Text style={{color: '#ffffff'}}>Post not found</Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.replyButton, canPost && styles.replyButtonActive]}
          onPress={handlePost}
          disabled={!canPost || isPosting}
        >
          <Text style={[styles.replyButtonText, canPost && styles.replyButtonTextActive]}>
            {isPosting ? 'Replying...' : 'Reply'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Original Post */}
        <View style={styles.originalPost}>
          <View style={styles.postHeader}>
            <View style={styles.profileImage}>
              <Text style={styles.profileInitial}>{originalPost.username[0].toUpperCase()}</Text>
            </View>
            <View style={styles.postInfo}>
              <View style={styles.userInfo}>
                <Text style={styles.username}>{originalPost.username}</Text>
                <Text style={styles.handle}>{originalPost.handle}</Text>
                <Text style={styles.time}>·</Text>
                <Text style={styles.time}>{originalPost.time}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.postContent}>
            <Text style={styles.postText}>{originalPost.content}</Text>
          </View>

          <Text style={styles.replyingTo}>
            Replying to <Text style={styles.replyingToHandle}>{originalPost.handle}</Text>
          </Text>
        </View>

        {/* Reply Section */}
        <View style={styles.replySection}>
          <View style={styles.profileImageSmall}>
            <Text style={styles.profileInitialSmall}>{profileData.getUserProfile.username[0].toUpperCase()}</Text>
          </View>
          
          <View style={styles.inputSection}>
            <TextInput
              style={styles.textInput}
              placeholder="Post your reply"
              placeholderTextColor="#71767b"
              value={commentText}
              onChangeText={setCommentText}
              multiline
              autoFocus
              textAlignVertical="top"
            />
            
            {/* Media Options */}
            <View style={styles.mediaOptions}>
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="image-outline" size={20} color="#1d9bf0" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="videocam-outline" size={20} color="#1d9bf0" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="bar-chart-outline" size={20} color="#1d9bf0" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="happy-outline" size={20} color="#1d9bf0" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="calendar-outline" size={20} color="#1d9bf0" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Privacy Settings */}
        <View style={styles.privacySection}>
          <TouchableOpacity style={styles.privacyButton}>
            <Ionicons name="globe-outline" size={16} color="#1d9bf0" />
            <Text style={styles.privacyText}>Everyone can reply</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        <View style={styles.characterCount}>
          {commentText.length > 0 && (
            <>
              {/* Progress Circle */}
              <View style={styles.progressContainer}>
                <View style={styles.progressCircle}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { 
                        transform: [{ rotate: `${getCircleProgress() * 360}deg` }],
                        borderColor: getCharacterCountColor()
                      }
                    ]} 
                  />
                </View>
                {charactersLeft <= 20 && (
                  <Text style={[styles.characterCountText, { color: getCharacterCountColor() }]}>
                    {charactersLeft}
                  </Text>
                )}
              </View>
            </>
          )}
        </View>
      </View>
    </SafeAreaView>
  )
}

export default AddCommentScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  cancelButton: {
    padding: 8,
  },
  cancelText: {
    color: '#ffffff',
    fontSize: 16,
  },
  replyButton: {
    backgroundColor: '#0f4e78',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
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
  content: {
    flex: 1,
  },
  originalPost: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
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
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  username: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
    marginRight: 4,
  },
  handle: {
    color: '#71767b',
    fontSize: 15,
    marginRight: 4,
  },
  time: {
    color: '#71767b',
    fontSize: 15,
    marginRight: 4,
  },
  postContent: {
    marginLeft: 52,
    marginBottom: 12,
  },
  postText: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 20,
  },
  replyingTo: {
    marginLeft: 52,
    color: '#71767b',
    fontSize: 15,
  },
  replyingToHandle: {
    color: '#1d9bf0',
  },
  replySection: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  profileImageSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1d9bf0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  profileInitialSmall: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputSection: {
    flex: 1,
  },
  textInput: {
    color: '#ffffff',
    fontSize: 18,
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  mediaOptions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mediaButton: {
    marginRight: 20,
    padding: 4,
  },
  privacySection: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
  },
  privacyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  privacyText: {
    color: '#1d9bf0',
    fontSize: 15,
    marginLeft: 8,
  },
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 0.5,
    borderTopColor: '#2f3336',
  },
  characterCount: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#2f3336',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressFill: {
    position: 'absolute',
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#1d9bf0',
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
  },
  characterCountText: {
    position: 'absolute',
    fontSize: 12,
    fontWeight: 'bold',
  },
})