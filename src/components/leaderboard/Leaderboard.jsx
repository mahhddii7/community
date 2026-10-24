import LeaderboardRow from './LeaderboardRow'
export default function Leaderboard({members}){return <div className="panel"><div className="panel-head"><div><h2>رتبه‌بندی اعضا</h2><span>بر اساس امتیاز مشارکت</span></div></div><div className="leader-list">{[...members].sort((a,b)=>b.points-a.points).map((m,i)=><LeaderboardRow key={m.id} member={m} index={i}/>)}</div></div>}
