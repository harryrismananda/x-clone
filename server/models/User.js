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
    const collection = this.getCollection();
    const user = await collection.findOne({ _id: new ObjectId(id) });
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
              $options: "i"
            }
          }
        ],
      })
      .toArray();
    return users;
  }
}
