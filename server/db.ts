import { Pool, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

// For development, allow running without database
let pool: Pool | null = null;
let db: any = null;

if (process.env.DATABASE_URL) {
  try {
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
    db = drizzle({ client: pool, schema });
    console.log("✅ Connected to PostgreSQL database");
  } catch (error) {
    console.warn("⚠️  Database connection failed, running in development mode");
  }
} else {
  console.log("ℹ️  No DATABASE_URL set, running in development mode");
}

export { pool, db };
