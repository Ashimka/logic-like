import "./App.css";
import { useEffect, useMemo, useState } from "react";
import { fetchIdeas, fetchMyVotes, voteForIdea } from "./api";
import type { ApiError, Idea, MyVotesInfo } from "./types";
import { VoteInfo } from "./components/VoteInfo";
import { Alerts } from "./components/Alerts";
import { IdeasList } from "./components/IdeasList";

function App() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [myVotes, setMyVotes] = useState<MyVotesInfo | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        setLoading(true);
        const [ideasData, myVotesData] = await Promise.all([
          fetchIdeas(),
          fetchMyVotes(),
        ]);
        setIdeas(ideasData);
        setMyVotes(myVotesData);
      } catch (err) {
        console.log(err);
        setError("Не удалось загрузить данные");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const votesRemaining = myVotes?.votesRemaining ?? 0;
  const votedSet = useMemo(
    () => new Set(myVotes?.votedIdeaIds ?? []),
    [myVotes]
  );

  const canVoteMore = useMemo(() => votesRemaining > 0, [votesRemaining]);

  async function handleVote(ideaId: number) {
    setError(null);
    setInfo(null);
    setVoting(ideaId);
    try {
      const res = await voteForIdea(ideaId);
      setInfo(res.message);
      setIdeas((prev) =>
        prev.map((i) =>
          i.id === ideaId ? { ...i, votes_count: i.votes_count + 1 } : i
        )
      );
      setMyVotes((prev) =>
        prev
          ? {
              ...prev,
              votesCount: prev.votesCount + 1,
              votesRemaining: res.votesRemaining,
              votedIdeaIds: prev.votedIdeaIds
                ? Array.from(new Set([...(prev.votedIdeaIds ?? []), ideaId]))
                : [ideaId],
            }
          : prev
      );
    } catch (err) {
      const apiErr = err as ApiError;
      if (apiErr.statusCode === 409) {
        setError(apiErr.error);
      }
      if (apiErr.statusCode === 409 && apiErr.currentVotes === 10) {
        setError(apiErr.error);

        if (
          typeof apiErr.currentVotes === "number" &&
          typeof apiErr.maxVotes === "number"
        ) {
          setMyVotes((prev) =>
            prev
              ? {
                  ...prev,
                  votesCount: apiErr.currentVotes!,
                  votesRemaining: apiErr.maxVotes! - apiErr.currentVotes!,
                  maxVotes: apiErr.maxVotes!,
                }
              : prev
          );
        }
      } else {
        setError(apiErr.error || "Ошибка при голосовании");
      }
    } finally {
      setVoting(null);
    }
  }

  if (loading) return <div className="container">Загрузка…</div>;

  return (
    <div className="container">
      <h1>Идеи для продукта</h1>

      <VoteInfo myVotes={myVotes} />
      <Alerts error={error} info={info} />
      <IdeasList
        ideas={ideas}
        canVoteMore={canVoteMore}
        votingId={voting}
        onVote={handleVote}
        votedSet={votedSet}
      />
    </div>
  );
}

export default App;
