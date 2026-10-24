import { ArrowLeft, Medal } from 'lucide-react'
import Avatar from './Avatar'
export default function LeaderboardPreview({ members, onViewAll }) {
  const leaders = [...members].sort((a,b) => b.points-a.points).slice(0,5)
  return <section className="surface leaderboard-panel"><div className="panel-heading"><div><span className="eyebrow">پیشتازان مشارکت</span><h3>جدول امتیازها</h3></div><button className="text-button" onClick={onViewAll}>مشاهده همه <ArrowLeft size={15}/></button></div><div className="leaderboard-list">{leaders.map((member, index) => <div className={`leader-row ${index===0?'leader-first':''}`} key={member.id}><span className={`rank rank-${index+1}`}>{index===0?<Medal size={17}/>:String(index+1).padStart(2,'0')}</span><Avatar initials={member.initials}/><div className="leader-person"><b>{member.name}</b><small>{member.role}</small></div><div className="leader-points"><b>{member.points.toLocaleString('fa-IR')}</b><small>امتیاز</small></div></div>)}</div><div className="panel-footnote">امتیازها بر اساس فعالیت‌های ثبت‌شده در انجمن محاسبه شده‌اند.</div></section>
}
