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