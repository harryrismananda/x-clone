import { ObjectId } from "mongodb";
import { getDB } from "../config/mongodb.js";

export default class Post {
  static getCollection() {
    const db = getDB();
    const collection = db.collection("posts");
    return collection;
  }

  static async getPosts() {
    const collection = this.getCollection();
    const posts = await collection
      .aggregate(
        [
          {
            $lookup: {
              from: "users",
              localField: "authorId",
              foreignField: "_id",
              as: "author",
            },
          },
          { $unwind: { path: "$author" } },
          { $sort: { createdAt: -1 } }
        ],
        { maxTimeMS: 60000, allowDiskUse: true }
      )
      .toArray();
    return posts;
  }

  static async getPostById(id) {
    const collection = this.getCollection();
    const post = await collection.aggregate(
  [
    {
      $match: {
        _id: new ObjectId(id)
      }
    },
    {
      $lookup: {
        from: 'users',
        localField: 'authorId',
        foreignField: '_id',
        as: 'author'
      }
    },
    { $unwind: { path: '$author' } }
  ],
  { maxTimeMS: 60000, allowDiskUse: true }
).toArray();
    return post[0];
  }

  static async createNewPost(payload) {
    const collection = this.getCollection();
    await collection.insertOne(payload);
    return "New post has been created";
  }

  static async addComment(postId, payload) {
    const collection = this.getCollection();
    await collection.updateOne(
      { _id: new ObjectId(postId) },
      { $push: { comments: payload } }
    );
    return `New comment has been added to post ${postId}`;
  }

  static async addLike(postId, payload) {
    const collection = this.getCollection();
    await collection.updateOne(
      { _id: new ObjectId(postId) },
      { $push: { likes: payload } }
    );
    return `New like has been added to post ${postId}`;
  }
}
