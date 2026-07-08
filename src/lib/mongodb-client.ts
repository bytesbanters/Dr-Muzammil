import { MongoClient } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI;

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

/**
 * Native MongoClient promise, used exclusively by the NextAuth MongoDB adapter
 * (which requires the raw driver client rather than a Mongoose connection).
 * Resolves to null when MONGODB_URI is not configured yet.
 */
let clientPromise: Promise<MongoClient> | null = null;

if (MONGODB_URI) {
  if (!global._mongoClientPromise) {
    const client = new MongoClient(MONGODB_URI);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
}

export default clientPromise;
