import type { ApiError, Idea, MyVotesInfo, VoteResponse } from "./types";

const API_BASE = "/api";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const data = (await response.json()) as ApiError;
      throw data;
    }
    throw { error: await response.text() } as ApiError;
  }
  return (await response.json()) as T;
}

export async function fetchIdeas(): Promise<Idea[]> {
  return handleResponse<Idea[]>(await fetch(`${API_BASE}/ideas`));
}

export async function voteForIdea(ideaId: number): Promise<VoteResponse> {
  return handleResponse<VoteResponse>(
    await fetch(`${API_BASE}/ideas/${ideaId}/vote`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    })
  );
}

export async function fetchMyVotes(): Promise<MyVotesInfo> {
  return handleResponse<MyVotesInfo>(await fetch(`${API_BASE}/votes/my`));
}
