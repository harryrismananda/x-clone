import { gql } from "@apollo/client";

export const LIKE = gql`
mutation AddLike($postId: ID) {
  addLike(postId: $postId)
}
`

export const UNLIKE = gql`
mutation Unlike($postId: ID) {
  unlike(postId: $postId)
}`

export const LOGIN = gql`
mutation loginUser($user: LoginInput) {
  loginUser(user: $user)
}
`

export const REGISTER = gql`
mutation register($newUser: UserInput) {
  registerUser(newUser: $newUser)
}
`

export const CREATE_POST = gql`
mutation CreatePost($newPost: PostInput) {
  createPost(newPost: $newPost)
}
`

export const FOLLOW = gql`
mutation CreateFollow($followingId: ID) {
  createFollow(followingId: $followingId)
}`

export const UNFOLLOW = gql`
mutation Unfollow($followingId: ID) {
  unfollow(followingId: $followingId)
}
`

export const COMMENT = gql`
mutation AddComment($newComment: CommentInput) {
  addComment(newComment: $newComment)
}`

