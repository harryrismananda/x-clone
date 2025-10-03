import { ObjectId } from "mongodb";
import { getDB } from "../config/mongodb.js";

export default class Follow {
  static getCollection() {
    const db = getDB();
    const collection = db.collection("follows");
    return collection;
  }

  static async createFollows(payload){
    const collection = this.getCollection()
    await collection.insertOne(payload)
    return "New follow data has been created successfully"
  }

  static async getFollows(){
    const collection = this.getCollection()
    const follows = await collection.find().toArray()
    return follows
  }

  static async getFollowByFollowerId(followerId, followingId){
    const collection = this.getCollection()
    const follow = await collection.findOne({followerId,
     followingId
    })
    return follow
  }

  static async unfollow(followerId, followingId){
    const collection = this.getCollection()
    await collection.deleteOne({followerId, followingId})
    return "Unfollowed successfully"
  }
  


}