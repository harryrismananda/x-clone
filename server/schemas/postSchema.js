import Post from "../models/Post.js";

export const postTypeDefs = `
type Post {
    _id: ID
    content: String
    tags: [String]
    imgUrl: String
    authorId: ID
    comments: [Comments]
    likes: [Likes]
    createdAt: String
    updatedAt: String
}

type Query {
  getPosts: [Post]
  getPostById(id: ID): Post
}

input PostInput {
    content: String
    tags: [String]
    imgUrl: String
    authorId: ID
    createdAt: String
    updatedAt: String
}

input CommentInput {
    content: String
    username: String
    createdAt: String
    updatedAt: String
}

type Mutation {
  createPost(newPost: PostInput): String
  addComment(newComment: CommentInput): String
}


`;

export const postResolver = {
  Query: {
    getPosts: async () => {
      const posts = await Post.getPosts();
      return posts;
    },
    getPostById: async (_, args) => {
      const { id } = args;
      const post = await Post.getPostById(id);
      return post;
    },
  },
  Mutation: {
    createPost: async (_, args) => {
      const { content, tags, imgUrl, authorId, createdAt, updatedAt } =
        args.newPost;
      if (!content) throw new Error("Post content is required");
      if (!authorId) throw new Error("Author id is required");
      const payload = { content, tags, imgUrl, authorId, createdAt, updatedAt };
      const message = await Post.createNewPost(payload);
      return message;
    },
  },
};
