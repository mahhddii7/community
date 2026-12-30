import { useActivities } from "../hooks/useActivities";
import { useMembers } from "../hooks/useMembers";
import DashboardStats from "../components/dashboard/DashboardStats";
import UpcomingActivities from "../components/dashboard/UpcomingActivities";
import TopMembers from "../components/dashboard/TopMembers";
import ParticipationFlow from "../components/dashboard/ParticipationFlow";
export default function DashboardPage() {
  const { activities } = useActivities();
  const { members } = useMembers();
  return (
    <div>
      <div className="hero">
        <div>
          <span>پنل مدیریت جامعه</span>
          <h2>مشارکت را به یک عادت تبدیل کنیم.</h2>
          <p>فعالیت، تجربه و تعامل اعضا را در یک فضای ساده مدیریت کنید.</p>
        </div>
        <div className="hero-orb">COMMUNITY</div>
      </div>
      <DashboardStats members={members} activities={activities} />
      <div className="two-col">
        <UpcomingActivities activities={activities} />
        <TopMembers members={members} />
      </div>
      <ParticipationFlow />
    </div>
  );
}
