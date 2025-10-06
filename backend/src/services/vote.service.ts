import type { Vote } from "../models/vote.model.js";
import { pool } from "../database/database.js";
import { config } from "../config/index.js";

export class VoteService {
  getMaxVotesPerIP(): number {
    return config.voting.maxVotesPerIP;
  }

  async getVotesCountByIP(ipAddress: string): Promise<number> {
    const result = await pool.query(
      "SELECT COUNT(*) as count FROM votes WHERE ip_address = $1",
      [ipAddress]
    );
    return parseInt(result.rows[0].count);
  }

  async hasVotedForIdea(ideaId: number, ipAddress: string): Promise<boolean> {
    const result = await pool.query(
      "SELECT 1 FROM votes WHERE idea_id = $1 AND ip_address = $2",
      [ideaId, ipAddress]
    );
    return result.rows.length > 0;
  }

  async addVote(ideaId: number, ipAddress: string): Promise<Vote> {
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      const voteResult = await client.query(
        "INSERT INTO votes (idea_id, ip_address) VALUES ($1, $2) RETURNING *",
        [ideaId, ipAddress]
      );

      await client.query(
        "UPDATE ideas SET votes_count = votes_count + 1 WHERE id = $1",
        [ideaId]
      );

      await client.query("COMMIT");
      return voteResult.rows[0];
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async getVotesByIP(ipAddress: string): Promise<Vote[]> {
    const result = await pool.query(
      `SELECT v.id, v.idea_id, v.ip_address, v.created_at, i.title as idea_title
       FROM votes v
       JOIN ideas i ON v.idea_id = i.id
       WHERE v.ip_address = $1
       ORDER BY v.created_at DESC`,
      [ipAddress]
    );
    return result.rows;
  }
}
