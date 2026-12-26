import { Award, ArrowLeft, ArrowUpLeft, Trophy } from "lucide-react";

const rankLabels = ["رتبهٔ اول", "رتبهٔ دوم", "رتبهٔ سوم"];

export default function TopThreeCards({ members, onSelect, onViewAll, onViewMonthly }) {
  const leaders = [...members].sort((a, b) => b.points - a.points).slice(0, 3);

  return (
    <section className="top-three-showcase" aria-labelledby="top-three-title">
      <div className="top-three-heading">
        <div>
          <span className="eyebrow">پیشتازان مشارکت</span>
          <h2 id="top-three-title">سه نفر اول جدول</h2>
          <p>امتیازهای ثبت‌شده تا امروز</p>
        </div>
        <div className="top-three-actions">
          <button className="text-button" type="button" onClick={onViewMonthly}>
            لیدربورد ماه جاری <ArrowUpLeft size={14} />
          </button>
          <button className="text-button" type="button" onClick={onViewAll}>
            جدول کلی <ArrowLeft size={15} />
          </button>
        </div>
      </div>

      <div className="top-three-grid">
        {leaders.map((member, index) => {
          const RankIcon = index === 0 ? Trophy : Award;
          return (
            <button
              className={"top-three-card top-three-card-" + (index + 1)}
              key={member.id}
              type="button"
              onClick={() => onSelect(member)}
              aria-label={"نمایش پروفایل " + member.name + "، رتبه " + (index + 1)}
            >
              <span className="top-three-card-glow" aria-hidden="true" />
              <span className="top-three-rank">
                <RankIcon size={16} />
                <span>{rankLabels[index]}</span>
                <b>{String(index + 1).padStart(2, "0")}</b>
              </span>
              <span className="top-three-avatar">{member.initials}</span>
              <span className="top-three-member">
                <b>{member.name}</b>
                <small>{member.role}</small>
              </span>
              <span className="top-three-score">
                <strong>{member.points.toLocaleString("fa-IR")}</strong>
                <small>امتیاز کل</small>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
