import { gql } from "@apollo/client";

export const POSTS = gql`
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
`;

export const GET_POST_DETAIL=gql`
query GetPostById($postId: ID) {
  getPostById(id: $postId) {
    _id
    author {
      _id
      name
      username
    }
    authorId
    comments {
      content
      username
    }
    content
    createdAt
    imgUrl
    likes {
      username
      createdAt
    }
    tags
  }
}
`

export const USER_PROFILE = gql`
query GetUserProfile {
  getUserProfile {
    _id
    email
    followersData {
      username
      name
      _id
    }
    followingData {
      _id
      name
      username
    }
    name
    username
  }
}
`

export const USER_POST = gql`
query GetUserPost {
  getUserPost {
    _id
    author {
      name
      username
    }
    comments {
      username
    }
    content
    createdAt
    imgUrl
    likes {
      username
    }
    tags
    authorId
  }
}
`

export const SEARCH_USER = gql`
query SearchUser($query: String) {
  searchUser(query: $query) {
    _id
    email
    followersData {
      _id
      username
      name
    }
    followingData {
      _id
      username
      name
    }
    name
    username
  }
}
`

export const GET_USER_BY_ID = gql`
query GetUserById($getUserByIdId: ID) {
  getUserById(id: $getUserByIdId) {
    _id
    email
    name
    username
    followersData {
      _id
      name
      username
    }
    followingData {
      _id
      name
      username
    }
  }
}
`