import { MongoClient } from "mongodb";

// Replace the uri string with your connection string
const uri = process.env.MONGODB_CONNECTION_URL;

export const client = new MongoClient(uri);
let db = null

function connect () {
    try {
        db = client.db(process.env.DB_NAME);
        return db
    } catch (err) {
        console.log("error connection to mongoDB", err);
    }
}

export const getDB = () => {
  if (!db) {
    return connect()
  }
  return db
}
