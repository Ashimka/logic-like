export type Idea = {
  id: number;
  title: string;
  description: string;
  votes_count: number;
  created_at: string;
};

export type MyVotesInfo = {
  ip: string;
  votesCount: number;
  maxVotes: number;
  votesRemaining: number;
  votedIdeaIds?: number[];
};

export type VoteResponse = {
  message: string;
  ideaId: number;
  votesRemaining: number;
};

export type ApiError = {
  error: string;
  statusCode: number;
  currentVotes?: number;
  maxVotes?: number;
};
