export default function MemberCard({ member }) {
  return (
    <article className="member-card">
      <div className="avatar large">{member.initials}</div>
      <div className="member-info">
        <h3>{member.name}</h3>
        <span>{member.role}</span>
      </div>
      <div className="member-stats">
        <strong>{member.points.toLocaleString("fa-IR")}</strong>
        <span>امتیاز</span>
      </div>
    </article>
  );
}
