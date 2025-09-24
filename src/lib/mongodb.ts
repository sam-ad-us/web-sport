import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI as string;
if (!uri) {
  // Intentionally not throwing at import time to avoid build-time failures in Next.js
  // The API route that uses the client will validate this and return a helpful error.
  // eslint-disable-next-line no-console
  console.warn('MONGODB_URI is not set. Set it in your environment to enable database access.');
}

// Declare global variables to persist the Mongo client/promise across HMR in development
declare global {
  // eslint-disable-next-line no-var
  var _mongoClient: MongoClient | null;
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | null;
}

// Initialize globals if they don't exist
globalThis._mongoClient ??= null;
globalThis._mongoClientPromise ??= null;

async function createClient(): Promise<MongoClient> {
  if (!uri) {
    throw new Error('Missing MONGODB_URI. Please set it in your .env file.');
  }
  const client = new MongoClient(uri);
  await client.connect();
  return client;
}

export async function getMongoClient(): Promise<MongoClient> {
  if (globalThis._mongoClient) return globalThis._mongoClient;
  if (!globalThis._mongoClientPromise) {
    globalThis._mongoClientPromise = createClient();
  }
  globalThis._mongoClient = await globalThis._mongoClientPromise;
  return globalThis._mongoClient;
}

export async function getDb(dbName?: string) {
  const client = await getMongoClient();
  return client.db(dbName);
}
