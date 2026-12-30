import { useMembers } from "../hooks/useMembers";
import Leaderboard from "../components/leaderboard/Leaderboard";
export default function LeaderboardPage() {
  const { members } = useMembers();
  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">Participation Ranking</span>
          <h2>رتبه‌بندی</h2>
          <p>نمایش میزان مشارکت اعضای انجمن.</p>
        </div>
      </div>
      <Leaderboard members={members} />
    </div>
  );
}
