
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI!;

if (!uri) {
  throw new Error("Missing MONGODB_URI");
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

const globalForMongo = globalThis as unknown as {
  mongoPromise?: Promise<MongoClient>;
};

if (!globalForMongo.mongoPromise) {

  client = new MongoClient(uri);
  globalForMongo.mongoPromise = client.connect();

}

clientPromise = globalForMongo.mongoPromise;

export default clientPromise;
