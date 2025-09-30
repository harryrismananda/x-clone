import { ObjectId } from "mongodb";
import Follow from "../models/Follow.js";

export const followTypeDefs = `#graphql
  type Follow {
    _id: ID
    followerId: ID
    followingId: ID
    createdAt: String
    updatedAt: String
  }

  type Query {
    getFollow: [Follow]
  }

  type Mutation {
    createFollow(followingId: ID): String
  }
`;

export const followResolver= {
  Query:{
    getFollow: async (_, args, contextValue) => {
      const user = await contextValue.authN()
      const follows = await Follow.getFollows()
      return follows
    }
  },
  Mutation:{
    createFollow: async (_, args, contextValue) => {
      const user = await contextValue.authN()
      const followingId = new ObjectId(args.followingId)
      const createdAt = new Date().toISOString()
      const updatedAt = new Date().toISOString()
      const payload = {followerId: user._id, followingId, createdAt, updatedAt}
      const message = await Follow.createFollows(payload)
      return message

    }
  }
}