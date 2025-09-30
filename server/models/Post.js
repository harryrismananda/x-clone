import { ObjectId } from "mongodb";
import { getDB } from "../config/mongodb.js";

export default class Post {
  static getCollection() {
    const db = getDB();
    const collection = db.collection("posts");
    return collection;
  }

  static async getPosts () {
    const collection = this.getCollection()
    const posts = await collection.find({}).toArray()
    return posts
  }

  static async getPostById(id){
    const collection = this.getCollection()
    const post = await collection.findOne({_id: new ObjectId(id)})
    return post
  }

  static async createNewPost(payload){
    const collection = this.getCollection()
    await collection.insertOne(payload)
    return "New post has been created"
  }

  static async addComment (postId, payload){
    const collection = this.getCollection()
    await collection.updateOne({_id: new ObjectId(postId)}, {$push: {Comment: payload}})
    return `New comment has been added to post ${postId}`
  }

  static async addLike (postId, payload){
    const collection = this.getCollection()
    await collection.updateOne({_id: new ObjectId(postId)}, {$push: {Like: payload}})
    return `New like has been added to post ${postId}`
  }


}