import type { Idea } from "../types";

type IdeaItemProps = {
  idea: Idea;
  disabled: boolean;
  voting: boolean;
  alreadyVoted: boolean;
  onVote: (ideaId: number) => void;
};

export function IdeaItem({
  idea,
  disabled,
  voting,
  alreadyVoted,
  onVote,
}: IdeaItemProps) {
  return (
    <li className="idea">
      <div className="idea-header">
        <div className="idea-title">{idea.title}</div>
        <div className="idea-votes">Голоса: {idea.votes_count}</div>
      </div>
      <div className="idea-desc">{idea.description}</div>
      <div className="idea-actions">
        {!alreadyVoted && (
          <button disabled={disabled} onClick={() => onVote(idea.id)}>
            {voting ? "Голосуем…" : "Проголосовать"}
          </button>
        )}
      </div>
    </li>
  );
}
