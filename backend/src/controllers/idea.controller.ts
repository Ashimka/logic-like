import type { Request, Response } from "express";
import { IdeaService } from "../services/idea.service.js";

export class IdeaController {
  private ideaService: IdeaService;

  constructor() {
    this.ideaService = new IdeaService();
  }

  async getAllIdeas(req: Request, res: Response): Promise<void> {
    try {
      const ideas = await this.ideaService.getAllIdeas();
      res.json(ideas);
    } catch (error) {
      console.error("Ошибка при получении идей:", error);
      res.status(500).json({ error: "Внутренняя ошибка сервера" });
    }
  }
}
