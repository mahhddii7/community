import { Users, CalendarDays, Star, TrendingUp } from "lucide-react";
import StatCard from "../common/StatCard";
export default function DashboardStats({ members, activities }) {
  const total = members.reduce((s, x) => s + x.points, 0);
  return (
    <div className="stats-grid">
      <StatCard icon={Users} label="اعضای فعال" value={members.length} />
      <StatCard
        icon={CalendarDays}
        label="فعالیت‌های باز"
        value={activities.filter((x) => x.status === "open").length}
      />
      <StatCard
        icon={Star}
        label="مجموع امتیاز"
        value={total.toLocaleString("fa-IR")}
      />
      <StatCard
        icon={TrendingUp}
        label="فعالیت این ماه"
        value={activities.length}
      />
    </div>
  );
}
