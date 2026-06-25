import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

// Detect if the URI is a placeholder (not a real connection string)
const isPlaceholder = !MONGODB_URI
  || MONGODB_URI.includes('username:password')
  || MONGODB_URI.includes('your-')
  || MONGODB_URI === 'mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority';

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  failed: boolean;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? { conn: null, promise: null, failed: false };

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

/**
 * Returns true if MongoDB is available (not a placeholder URI and connection works).
 */
export function isMongoAvailable(): boolean {
  return !isPlaceholder && !cached.failed;
}

export async function connectDB(): Promise<typeof mongoose> {
  if (isPlaceholder) {
    throw new Error('MONGODB_URI is not configured (placeholder detected)');
  }

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    cached.failed = true;
    throw e;
  }

  return cached.conn;
}

export default connectDB;
