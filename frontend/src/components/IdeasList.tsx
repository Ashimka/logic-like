import type { Idea } from "../types";
import { IdeaItem } from "./IdeaItem";

type IdeasListProps = {
  ideas: Idea[];
  canVoteMore: boolean;
  votingId: number | null;
  onVote: (ideaId: number) => void;
  votedSet?: Set<number>;
};

export function IdeasList({
  ideas,
  canVoteMore,
  votingId,
  onVote,
  votedSet,
}: IdeasListProps) {
  return (
    <ul className="ideas">
      {ideas.map((idea) => {
        const alreadyVoted = votedSet?.has(idea.id) ?? false;
        return (
          <IdeaItem
            key={idea.id}
            idea={idea}
            disabled={!canVoteMore || votingId === idea.id}
            voting={votingId === idea.id}
            alreadyVoted={alreadyVoted}
            onVote={onVote}
          />
        );
      })}
    </ul>
  );
}
