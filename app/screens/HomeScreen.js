
import { SafeAreaView } from 'react-native-safe-area-context'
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
  FlatList
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { gql } from '@apollo/client'
import { useQuery } from '@apollo/client/react'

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
`


const { width } = Dimensions.get('window')



const HomeScreen = () => {
  const {data, loading, error} = useQuery(POSTS);
  console.log(data);
  const navigation = useNavigation()

  if (loading) return <View><Text>loading....</Text></View>
  if (error) return <View><Text>error....</Text></View>
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      <FlatList
      data={data.getPosts}
      renderItem={({item}) => {
        return(
          <Pressable key={item._id}
          onPress={() => {
            navigation.navigate("PostDetailScreen", {
              postId: item._id
            })
          }}
          > 
            <View key={item._id} style={styles.tweetContainer}>
              {/* Profile Section */}
              <View style={styles.tweetHeader}>
                <View style={styles.profileImage}>
                  <Text style={styles.profileInitial}>{item.author.name[0].toUpperCase()}</Text>
                </View>
                <View style={styles.tweetInfo}>
                  <View style={styles.userInfo}>
                    <Text style={styles.username}>{item.author.username}</Text>
                    <Text style={styles.handle}>{item.author.username}</Text>
                    <Text style={styles.time}>·</Text>
                    <Text style={styles.time}>{new Date(item.createdAt).toISOString().split("T")[0]}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.moreButton}>
                  <Text style={styles.moreIcon}>⋯</Text>
                </TouchableOpacity>
              </View>

              {/* Tweet Content */}
              <View style={styles.tweetContent}>
                <Text style={styles.tweetText}>{item.content}</Text>
              </View>

              {/* Action Buttons */}
              <View style={styles.tweetActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionIcon}>💬</Text>
                  <Text style={styles.actionCount}>{item.comments.length}</Text>
                </TouchableOpacity>
                
                
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionIcon}>🤍</Text>
                  <Text style={styles.actionCount}>{item.likes.length}</Text>
                </TouchableOpacity>
                
              
              </View>
             </View>
          </Pressable>

        )
      }}
      key={(item) => item._id}
      /> 

      

      {/* Floating Tweet Button */}
      <TouchableOpacity style={styles.floatingButton} 
      onPress={() => {
          navigation.navigate("CreatePostScreen")
        }}
      >
        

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