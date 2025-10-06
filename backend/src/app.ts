import express from "express";
import cors from "cors";

import { config } from "./config/index.js";
import routes from "./routes/index.js";

export function buildApp() {
  const app = express();

  app.use(express.json());
  app.use(cors(config.cors));

  app.use("/api", routes);

  app.use((error: any, req: any, res: any, next: any) => {
    console.error("Необработанная ошибка:", error);
    res.status(500).json({ error: "Внутренняя ошибка сервера" });
  });

  return app;
}
