import React, { useContext, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ScrollView,
  Alert,
  StatusBar 
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useMutation } from "@apollo/client/react";
import { CREATE_POST } from '../graphql/mutations';
import ProfileContext from '../contexts/ProfileContext'
import { POSTS, USER_POST } from '../graphql/queries'

const CreatePostScreen = () => {
  const navigation = useNavigation()
  const profileData = useContext(ProfileContext)
  const [createPost, {data, loading, error}] = useMutation(CREATE_POST, {
    onCompleted: () => {
      navigation.navigate("SideBarNavigator")
    },
    refetchQueries: [{query: POSTS}, {query:USER_POST}] 
  })
  const [postText, setPostText] = useState('')
  const [isPosting, setIsPosting] = useState(false)
  
  const MAX_CHARACTERS = 280
  const charactersLeft = MAX_CHARACTERS - postText.length
  const isOverLimit = charactersLeft < 0
  const canPost = postText.trim().length > 0 && !isOverLimit


  const handlePost = async () => {
    if (!canPost) return
    createPost({variables:
      {
        newPost: {
        content: postText,
        imgUrl: null,
        tags: null
  }}
    })
    setIsPosting(true)
    
    // Simulate posting delay
    setTimeout(() => {
      setIsPosting(false)
      Alert.alert('Success', 'Your post has been published!', [
        { text: 'OK', onPress: () => setPostText('') }
      ])
    }, 1000)
    
  }

  const getCharacterCountColor = () => {
    if (charactersLeft < 0) return '#f4212e'
    if (charactersLeft <= 20) return '#ffad1f'
    return '#71767b'
  }

  const getCircleProgress = () => {
    const progress = postText.length / MAX_CHARACTERS
    return Math.min(progress, 1)
  }
  if(loading) return <View><Text>loading...</Text></View>
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.cancelButton}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.postButton, canPost && styles.postButtonActive]}
          onPress={handlePost}
          disabled={!canPost || isPosting}
        >
          <Text style={[styles.postButtonText, canPost && styles.postButtonTextActive]}>
            {isPosting ? 'Posting...' : 'Post'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* User Info */}
        <View style={styles.userSection}>
          <View style={styles.profileImage}>
            <Text style={styles.profileInitial}>{profileData.getUserProfile.username[0].toUpperCase()}</Text>
          </View>
          
          <View style={styles.inputSection}>
            {/* Text Input */}
            <TextInput
              style={styles.textInput}
              placeholder="What's happening?"
              placeholderTextColor="#71767b"
              value={postText}
              onChangeText={setPostText}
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
              
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="location-outline" size={20} color="#1d9bf0" />
              </TouchableOpacity>
              {error && <Text style={{color: "red"}}>{error?.message}</Text>}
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
          {postText.length > 0 && (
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

export default CreatePostScreen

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
  postButton: {
    backgroundColor: '#0f4e78',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  postButtonActive: {
    backgroundColor: '#1d9bf0',
  },
  postButtonText: {
    color: '#8b98a5',
    fontSize: 15,
    fontWeight: 'bold',
  },
  postButtonTextActive: {
    color: '#ffffff',
  },
  content: {
    flex: 1,
  },
  userSection: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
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
  inputSection: {
    flex: 1,
  },
  textInput: {
    color: '#ffffff',
    fontSize: 20,
    minHeight: 120,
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