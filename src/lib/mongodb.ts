import { MongoClient, type Db } from "mongodb";

type MongoGlobal = typeof globalThis & {
  _w3schoolMongoClientPromise?: Promise<MongoClient>;
};

const globalForMongo = globalThis as MongoGlobal;

export class MongoConfigurationError extends Error {
  constructor() {
    super("Cloud learning features are not configured. Set MONGODB_URI to enable quiz records and certificates.");
    this.name = "MongoConfigurationError";
  }
}

export async function getMongoDatabase(): Promise<Db> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new MongoConfigurationError();
  }

  let clientPromise = globalForMongo._w3schoolMongoClientPromise;
  if (!clientPromise) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    clientPromise = client.connect();
    globalForMongo._w3schoolMongoClientPromise = clientPromise;
    clientPromise.catch(() => {
      if (globalForMongo._w3schoolMongoClientPromise === clientPromise) {
        delete globalForMongo._w3schoolMongoClientPromise;
      }
    });
  }

  const client = await clientPromise;
  return client.db(process.env.MONGODB_DATABASE?.trim() || "w3school");
}

export function mongoErrorResponse(error: unknown): Response {
  console.error("Cloud learning data request failed.", error);
  const message =
    error instanceof MongoConfigurationError
      ? error.message
      : "Cloud learning data is temporarily unavailable. Please try again.";

  return Response.json({ error: message }, { status: 503 });
}
