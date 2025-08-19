import { Pool } from 'pg'
// @ts-ignore
// Typescript: process.env requires Node.js types. Ensure @types/node is installed in devDependencies.
export const pool = new Pool({ connectionString: process.env.DATABASE_URL })
