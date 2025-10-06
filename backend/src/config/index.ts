import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: process.env.PORT || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  cors: {
    origin: process.env.CORS_ORIGIN || "*",
    credentials: true,
  },
  voting: {
    maxVotesPerIP: parseInt(process.env.MAX_VOTES_PER_IP || "10"),
  },
} as const;

export type Config = typeof config;
