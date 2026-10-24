import ActivityCard from '../activities/ActivityCard'
export default function UpcomingActivities({activities}){return <div className="panel"><div className="panel-head"><div><h2>فعالیت‌های پیش‌رو</h2><span>فرصت‌های بعدی برای مشارکت</span></div></div><div className="mini-activities">{activities.slice(0,3).map(x=><ActivityCard key={x.id} activity={x}/>)}</div></div>}
