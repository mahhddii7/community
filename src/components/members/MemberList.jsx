import MemberCard from "./MemberCard";
export default function MemberList({ members }) {
  return (
    <div className="member-grid">
      {members.map((x) => (
        <MemberCard key={x.id} member={x} />
      ))}
    </div>
  );
}
