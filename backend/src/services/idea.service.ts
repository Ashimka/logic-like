import type { Idea } from "../models/idea.model.js";
import { pool } from "../database/database.js";

export class IdeaService {
  async getAllIdeas(): Promise<Idea[]> {
    const result = await pool.query(`
      SELECT id, title, description, votes_count, created_at 
      FROM ideas 
      ORDER BY votes_count DESC, created_at DESC
    `);
    return result.rows;
  }

  async createIdea(title: string, description: string): Promise<Idea> {
    const result = await pool.query(
      "INSERT INTO ideas (title, description) VALUES ($1, $2) RETURNING *",
      [title, description]
    );
    return result.rows[0];
  }
}
