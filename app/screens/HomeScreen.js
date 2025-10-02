
import { SafeAreaView } from 'react-native-safe-area-context'
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions,
  StatusBar, 
  Button
} from 'react-native'
import { useNavigation } from '@react-navigation/native'

const { width } = Dimensions.get('window')

// Mock tweet data
const tweetData = [
  {
    id: 1,
    username: 'johndoe',
    handle: '@johndoe',
    time: '2h',
    content: 'Just finished building an amazing React Native app! The development experience keeps getting better 🚀',
    likes: 42,
    retweets: 12,
    comments: 8
  },
  {
    id: 2,
    username: 'techguru',
    handle: '@techguru',
    time: '4h',
    content: 'Hot take: TypeScript should be the default for all new JavaScript projects. The type safety alone saves so much debugging time.',
    likes: 128,
    retweets: 34,
    comments: 25
  },
  {
    id: 3,
    username: 'designpro',
    handle: '@designpro',
    time: '6h',
    content: 'Dark mode UI is not just about making things black. It\'s about creating the right contrast, hierarchy, and visual comfort for users.',
    likes: 89,
    retweets: 21,
    comments: 15
  },
  {
    id: 4,
    username: 'mobileDev',
    handle: '@mobileDev',
    time: '8h',
    content: 'Pro tip: Always test your React Native app on real devices. Simulators are great for development, but real devices show the true user experience.',
    likes: 156,
    retweets: 67,
    comments: 32
  }
]

const HomeScreen = () => {
  const navigation = useNavigation()
  const renderTweet = (tweet) => (
    <View key={tweet.id} style={styles.tweetContainer}>
      {/* Profile Section */}
      <View style={styles.tweetHeader}>
        <View style={styles.profileImage}>
          <Text style={styles.profileInitial}>{tweet.username[0].toUpperCase()}</Text>
        </View>
        <View style={styles.tweetInfo}>
          <View style={styles.userInfo}>
            <Text style={styles.username}>{tweet.username}</Text>
            <Text style={styles.handle}>{tweet.handle}</Text>
            <Text style={styles.time}>·</Text>
            <Text style={styles.time}>{tweet.time}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Text style={styles.moreIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* Tweet Content */}
      <View style={styles.tweetContent}>
        <Text style={styles.tweetText}>{tweet.content}</Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.tweetActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionCount}>{tweet.comments}</Text>
        </TouchableOpacity>
        
        
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>🤍</Text>
          <Text style={styles.actionCount}>{tweet.likes}</Text>
        </TouchableOpacity>
        
      
      </View>
    </View>
  )

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      <ScrollView 
        style={styles.feedContainer}
        showsVerticalScrollIndicator={false}
      >
        {tweetData.map(renderTweet)}
      </ScrollView>

      {/* Floating Tweet Button */}
      <TouchableOpacity style={styles.floatingButton}>
        <View> 
        <Text style={styles.floatingButtonText}>+</Text>
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  feedContainer: {
    flex: 1,
  },
  tweetContainer: {
    backgroundColor: '#000000',
    borderBottomWidth: 0.5,
    borderBottomColor: '#2f3336',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  tweetHeader: {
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
  tweetInfo: {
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
  moreButton: {
    padding: 4,
  },
  moreIcon: {
    color: '#71767b',
    fontSize: 16,
  },
  tweetContent: {
    marginLeft: 52,
    marginBottom: 12,
  },
  tweetText: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 20,
  },
  tweetActions: {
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
  actionIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  actionCount: {
    color: '#71767b',
    fontSize: 13,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1d9bf0',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  floatingButtonText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
})