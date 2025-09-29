import { MongoClient } from "mongodb";

// Replace the uri string with your connection string
const uri = "mongodb+srv://admin:admin@cluster0.l4jc60j.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

export const client = new MongoClient(uri);
let db = null

function connect () {
    try {
        db = client.db('gc01_hck87');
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
