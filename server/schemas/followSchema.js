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
    unfollow(followingId: ID): String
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
      const followerId = user._id
      const followingId = new ObjectId(args.followingId)
      const follow = await Follow.getFollowByFollowerId(followerId, followingId)
      // console.log(followerId, "<<<FOLLOWER")
      // console.log(followingId, "<<<FOLLOWING")
      if (follow) throw new Error("You already followed this person!")
      const createdAt = new Date()
      const updatedAt = new Date()
      const payload = {followerId, followingId, createdAt, updatedAt}
      const message = await Follow.createFollows(payload)
      return message
    },
    unfollow: async (_, args, contextValue) => {
      const user = await contextValue.authN()
      const followerId = user._id
      const followingId = new ObjectId(args.followingId)
      const follow = await Follow.getFollowByFollowerId(followerId, followingId)
      if (!follow) throw new Error("You haven't followed this person!")
      const message = await Follow.unfollow(followerId, followingId)
      return message
    }
  }
}