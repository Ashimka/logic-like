import type { MyVotesInfo } from "../types";

type VoteInfoProps = {
  myVotes: MyVotesInfo | null;
};

export function VoteInfo({ myVotes }: VoteInfoProps) {
  if (!myVotes) return null;
  return (
    <div className="info">
      Ваш IP: {myVotes.ip}. Осталось голосов: {myVotes.votesRemaining} из{" "}
      {myVotes.maxVotes}
    </div>
  );
}
