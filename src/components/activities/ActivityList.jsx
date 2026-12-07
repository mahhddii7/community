import ActivityCard from "./ActivityCard";
export default function ActivityList({ activities }) {
  return (
    <div className="activity-grid">
      {activities.map((x) => (
        <ActivityCard key={x.id} activity={x} />
      ))}
    </div>
  );
}
