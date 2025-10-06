import { Pool } from "pg";
import { databaseConfig } from "../config/database.js";

const pool = new Pool(databaseConfig);

export async function initializeDatabase() {
  const client = await pool.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS ideas (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        votes_count INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS votes (
        id SERIAL PRIMARY KEY,
        idea_id INTEGER REFERENCES ideas(id) ON DELETE CASCADE,
        ip_address INET NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(idea_id, ip_address)
      )
    `);

    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_votes_ip ON votes(ip_address)
    `);

    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_votes_idea_id ON votes(idea_id)
    `);

    console.log("База данных инициализирована успешно");
  } catch (error) {
    console.error("Ошибка при инициализации базы данных:", error);
    throw error;
  } finally {
    client.release();
  }
}

export { pool };
