import { CalendarDays, Users, ArrowUpLeft } from "lucide-react";
import ActivityTypeBadge from "./ActivityTypeBadge";
export default function ActivityCard({ activity }) {
  return (
    <article className="activity-card">
      <div className="card-top">
        <ActivityTypeBadge type={activity.type} />
        <span className={`status status-${activity.status}`}>
          {activity.status === "open" ? "باز" : "آینده"}
        </span>
      </div>
      <h3>{activity.title}</h3>
      <div className="activity-meta">
        <span>
          <CalendarDays size={15} />
          {activity.date}
        </span>
        <span>
          <Users size={15} />
          {activity.participants} نفر
        </span>
      </div>
      <div className="card-bottom">
        <strong>+{activity.points} امتیاز</strong>
        <button className="link-btn">
          مشاهده <ArrowUpLeft size={15} />
        </button>
      </div>
    </article>
  );
}
