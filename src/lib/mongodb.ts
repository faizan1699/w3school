import { MongoClient, type Db } from "mongodb";
import { jsonNoStore } from "@/lib/api-guard";

type MongoGlobal = typeof globalThis & {
  _w3schoolMongoClientPromise?: Promise<MongoClient>;
  _w3schoolMongoIndexesEnsured?: boolean;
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
  const db = client.db(process.env.MONGODB_DATABASE?.trim() || "w3school");

  if (!globalForMongo._w3schoolMongoIndexesEnsured) {
    globalForMongo._w3schoolMongoIndexesEnsured = true;
    void Promise.all([
      db
        .collection("certificates")
        .createIndex({ learnerId: 1, issuedAt: -1 }),
      db
        .collection("certificates")
        .createIndex({ attemptId: 1 }, { unique: true }),
      db
        .collection("quizAttempts")
        .createIndex({ learnerId: 1, attemptedAt: -1 }),
    ]).catch(() => undefined);
  }

  return db;
}

export function mongoErrorResponse(error: unknown): Response {
  const errorName = error instanceof Error ? error.name : "UnknownError";
  const errorCode =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code)
      : "unknown";
  // Log only non-sensitive identifiers; Mongo errors can contain connection details.
  console.error(
    `Cloud learning data request failed (${errorName}, code ${errorCode}).`,
  );
  const message =
    error instanceof MongoConfigurationError
      ? error.message
      : "Cloud learning data is temporarily unavailable. Please try again.";

  return jsonNoStore({ error: message }, { status: 503 });
}

// claymorphism: applied to src\lib\mongodb.ts
