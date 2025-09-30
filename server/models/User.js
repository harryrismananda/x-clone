import { ObjectId } from "mongodb";
import { getDB } from "../config/mongodb.js";

export default class User {
  static getCollection() {
    const db = getDB();
    const collection = db.collection("users");
    return collection;
  }

  static async getUsers() {
    const collection = this.getCollection();
    const users = await collection.find({}).toArray();
    return users;
  }

  static async getUserById(id) {
    // console.log(id)
    const collection = this.getCollection();
    const user = await collection.aggregate(
      [
        {
          $match: {
            _id: new ObjectId(id),
          },
        },
        {
          $lookup: {
            from: "follows",
            localField: "_id",
            foreignField: "followerId",
            as: "following",
          },
        },
        {
          $lookup: {
            from: "users",
            localField: "following.followingId",
            foreignField: "_id",
            as: "followingData",
          },
        },
        {
          $lookup: {
            from: "follows",
            localField: "_id",
            foreignField: "followingId",
            as: "followers",
          },
        },
        {
          $lookup: {
            from: "users",
            localField: "followers.followerId",
            foreignField: "_id",
            as: "followersData",
          },
        },
        { $project: { following: 0, followers: 0 } },
      ],
      { maxTimeMS: 60000, allowDiskUse: true }
    ).toArray();
    // console.log(user)
    return user;
  }

  static async getUserByUsername(username) {
    const collection = this.getCollection();
    const user = await collection.findOne({ username });
    return user;
  }

  static async getUserByEmail(email) {
    const collection = this.getCollection();
    const user = await collection.findOne({ email });
    return user;
  }

  static async createNewUser(payload) {
    const collection = this.getCollection();
    await collection.insertOne(payload);
    return "User registered successfully";
  }

  static async searchUserByUsernameOrName(searchTerm) {
    const collection = this.getCollection();
    const users = await collection
      .find({
        $or: [
          {
            username: {
              $regex: searchTerm,
              $options: "i",
            },
          },
          {
            name: {
              $regex: searchTerm,
              $options: "i",
            },
          },
        ],
      })
      .toArray();
    return users;
  }
}
