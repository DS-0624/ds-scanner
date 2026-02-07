import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL!;

// Create the connection client
const client = postgres(connectionString);

// Export the database tool
export const db = drizzle(client, { schema });