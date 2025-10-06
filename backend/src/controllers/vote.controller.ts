import type { Request, Response } from "express";
import { VoteService } from "../services/vote.service.js";
import { getClientIP } from "../middleware/ip.middleware.js";

export class VoteController {
  private voteService: VoteService;

  constructor() {
    this.voteService = new VoteService();
  }

  async voteForIdea(req: Request, res: Response): Promise<void> {
    try {
      const ideaId = parseInt(req.params.id || "0");
      const clientIP = getClientIP(req);

      if (isNaN(ideaId)) {
        res.status(400).json({ error: "Неверный ID идеи", statusCode: 400 });
        return;
      }

      const alreadyVoted = await this.voteService.hasVotedForIdea(
        ideaId,
        clientIP
      );
      if (alreadyVoted) {
        res.status(409).json({
          error: "Вы уже проголосовали за эту идею",
          statusCode: 409,
        });
        return;
      }

      const votesCount = await this.voteService.getVotesCountByIP(clientIP);
      const maxVotes = this.voteService.getMaxVotesPerIP();

      if (votesCount >= maxVotes) {
        res.status(409).json({
          error: `Превышен лимит голосов. С одного IP можно проголосовать максимум за ${maxVotes} идей`,
          statusCode: 409,
          currentVotes: votesCount,
          maxVotes,
        });
        return;
      }

      await this.voteService.addVote(ideaId, clientIP);

      res.status(201).json({
        message: "Голос успешно засчитан",
        ideaId,
        votesRemaining: maxVotes - votesCount - 1,
      });
    } catch (error) {
      console.error("Ошибка при голосовании:", error);

      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        error.code === "23505"
      ) {
        res.status(409).json({
          error: "Вы уже проголосовали за эту идею",
          statusCode: 409,
        });
        return;
      }

      res.status(500).json({ error: "Внутренняя ошибка сервера" });
    }
  }

  async getMyVotes(req: Request, res: Response): Promise<void> {
    try {
      const clientIP = getClientIP(req);
      const votesCount = await this.voteService.getVotesCountByIP(clientIP);
      const maxVotes = this.voteService.getMaxVotesPerIP();
      const myVotes = await this.voteService.getVotesByIP(clientIP);
      const votedIdeaIds = myVotes.map((v) => Number(v.idea_id));

      res.json({
        ip: clientIP,
        votesCount,
        maxVotes,
        votesRemaining: maxVotes - votesCount,
        votedIdeaIds,
      });
    } catch (error) {
      console.error("Ошибка при получении информации о голосах:", error);
      res.status(500).json({ error: "Внутренняя ошибка сервера" });
    }
  }
}
