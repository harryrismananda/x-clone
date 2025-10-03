import { redis } from "../config/redis.js";
import Post from "../models/Post.js";

export const postTypeDefs = `#graphql
type Comment {
  content: String
  username: String
  createdAt: String
  updatedAt: String  
}

type Like {
  username: String
  createdAt: String
  updatedAt: String
}
type Author {
  _id: ID
  name: String
  username: String
}

type Post {
    _id: ID
    content: String
    tags: [String]
    imgUrl: String
    authorId: ID
    comments: [Comment]
    likes: [Like]
    createdAt: String
    updatedAt: String
    author: Author
}

type Query {
  getPosts: [Post]
  getPostById(id: ID): Post
  getUserPost: [Post]
  getPostByAuthorId(authorId: ID): [Post] 
}

input PostInput {
    content: String
    tags: [String]
    imgUrl: String
}

input CommentInput {
    postId: ID
    content: String
}

type Mutation {
  createPost(newPost: PostInput): String
  addComment(newComment: CommentInput): String
  addLike(postId: ID): String
  unlike(postId: ID): String
}


`;

export const postResolver = {
  Query: {
    getPosts: async (_, __, contextValue) => {
      const user = await contextValue.authN()
      const postCached = await redis.get(`posts`)
      if (postCached) {
        return JSON.parse(postCached)
      }
      const posts = await Post.getPosts();
      await redis.set(`posts`, JSON.stringify(posts))
      // console.log(posts[0].author);
      return posts;
    },
    getPostById: async (_, args, contextValue) => {
      const user = await contextValue.authN()
      const { id } = args;
      const post = await Post.getPostById(id);
      return post;
    },
    getUserPost: async (_, __, contextValue) => {
      const user = await contextValue.authN()
      const posts = await Post.getUserPost(user._id);
      // console.log(posts[0].author);
      return posts;
    },
    getPostByAuthorId: async (_, args, contextValue) => {
      const user = await contextValue.authN()
      const posts = await Post.getUserPost(args.authorId);
      // console.log(posts[0].author);
      return posts;
    }
  },
  Mutation: {
    createPost: async (_, args, contextValue) => {
      const user = await contextValue.authN()
    // console.log(user);
      const { content, tags, imgUrl} =
        args.newPost;
      const authorId = user._id
      const createdAt = new Date()
      const updatedAt = new Date()
      if (!content) throw new Error("Post content is required");
      if (!authorId) throw new Error("Author id is required");
      const payload = { content, tags, imgUrl, authorId, createdAt, updatedAt, comments:[], likes:[] };
      const message = await Post.createNewPost(payload);
      await redis.del("posts")
      return message;
    },
    addComment: async (_, args, contextValue) => {
      const user = await contextValue.authN()
      const {postId, content} = args.newComment
      const createdAt = new Date()
      const updatedAt = new Date()
      const payload = {content, username: user.username, createdAt, updatedAt}
      const message = await Post.addComment(postId, payload)
      await redis.del("posts")
      return message
    },
    addLike: async (_, args, contextValue) => {
      const user = await contextValue.authN()
      const {postId} = args
      const createdAt = new Date()
      const updatedAt = new Date()
      const payload = {username: user.username, createdAt, updatedAt}
      const message = Post.addLike(postId, payload)
      await redis.del("posts")
      return message
    },
    unlike: async (_, args, contextValue) => {
      const user = await contextValue.authN()
      const {postId} = args
      const payload = {username: user.username}
      const message = Post.unlike(postId, payload)
      await redis.del("posts")
      return message
    }
  },
};
