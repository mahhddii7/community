import { CalendarDays, Medal, Trophy, UsersRound, Zap } from "lucide-react";
import { members } from "../../data/members";
import { currentMonthLeaderboard } from "../../data/currentMonthLeaderboard";
import SectionHeading from "./SectionHeading";

const formatNumber = (value) => Number(value || 0).toLocaleString("fa-IR");

export default function MonthlyLeaderboard({ onSelectMember }) {
  const membersById = new Map(members.map((member) => [member.id, member]));
  const totals = new Map();

  for (const result of currentMonthLeaderboard.results) {
    const member = membersById.get(result.memberId);
    if (!member) continue;

    const current = totals.get(result.memberId) || {
      member,
      points: 0,
      activityIds: new Set(),
    };
    current.points += Number(result.points || 0);
    current.activityIds.add(result.activityId);
    totals.set(result.memberId, current);
  }

  const sortedRows = [...totals.values()]
    .map((row) => ({
      member: row.member,
      points: row.points,
      activities: row.activityIds.size,
    }))
    .sort((a, b) => b.points - a.points);

  let previousPoints = null;
  let currentRank = 0;
  const rows = sortedRows.map((row, index) => {
    if (row.points !== previousPoints) {
      currentRank = index + 1;
      previousPoints = row.points;
    }
    return { ...row, rank: currentRank };
  });

  const totalPoints = rows.reduce((total, row) => total + row.points, 0);
  const activityCount = new Set(
    currentMonthLeaderboard.results.map((result) => result.activityId),
  ).size;
  const leader = rows[0];

  return (
    <main className="inner-page monthly-board-page">
      <SectionHeading
        eyebrow={currentMonthLeaderboard.period + " · MONTHLY SCOREBOARD"}
        title="لیدربورد ماه جاری"
        description="امتیازهای این ماه را جدا از رتبه‌بندی کلی انجمن ببین."
      />

      <section className="monthly-board-hero">
        <div className="monthly-board-intro">
          <span className="monthly-board-period">
            <CalendarDays size={15} />
            {currentMonthLeaderboard.period} · {currentMonthLeaderboard.activityDate}
          </span>
          <h3>{currentMonthLeaderboard.activityTitle}</h3>
          <p>
            جمع امتیاز هر عضو از فعالیت‌های ماه جاری در این جدول آمده است.
            امتیازهای برابر، رتبهٔ مشترک دارند.
          </p>
        </div>
        {leader && (
          <div className="monthly-board-leader">
            <span className="monthly-board-leader-label">
              <Trophy size={15} /> پیشتاز ماه
            </span>
            <div className="monthly-board-leader-person">
              <span className="monthly-board-leader-avatar">{leader.member.initials}</span>
              <span>
                <b>{leader.member.name}</b>
                <small>{formatNumber(leader.points)} امتیاز این ماه</small>
              </span>
            </div>
          </div>
        )}
      </section>

      <div className="monthly-board-stats">
        <article className="monthly-board-stat">
          <span className="monthly-board-stat-icon"><UsersRound size={18} /></span>
          <span><small>شرکت‌کننده</small><strong>{formatNumber(rows.length)}</strong></span>
        </article>
        <article className="monthly-board-stat">
          <span className="monthly-board-stat-icon monthly-board-stat-icon-gold"><Medal size={18} /></span>
          <span><small>فعالیت ثبت‌شده</small><strong>{formatNumber(activityCount)}</strong></span>
        </article>
        <article className="monthly-board-stat">
          <span className="monthly-board-stat-icon monthly-board-stat-icon-soft"><Zap size={18} /></span>
          <span><small>مجموع امتیازهای ماه</small><strong>{formatNumber(totalPoints)}</strong></span>
        </article>
      </div>

      <section className="surface monthly-board-table">
        <div className="monthly-board-table-heading">
          <div>
            <span className="eyebrow">CURRENT MONTH RANKING</span>
            <h3>رتبه‌بندی اعضا</h3>
          </div>
          <span className="monthly-board-count">{formatNumber(rows.length)} نفر</span>
        </div>
        <div className="monthly-board-head">
          <span>رتبه</span>
          <span>عضو</span>
          <span>فعالیت</span>
          <span>امتیاز این ماه</span>
        </div>
        <div className="monthly-board-list">
          {rows.map((row) => (
            <div className="monthly-board-row" key={row.member.id}>
              <span className={"monthly-board-rank " + (row.rank === 1 ? "monthly-board-rank-first" : "")}>
                {row.rank === 1 && <Trophy size={14} />}
                {formatNumber(row.rank)}
              </span>
              <button
                className="monthly-board-person"
                type="button"
                onClick={() => onSelectMember?.(row.member)}
                aria-label={"نمایش پروفایل " + row.member.name}
              >
                <span className="monthly-board-avatar">{row.member.initials}</span>
                <span className="monthly-board-member-copy">
                  <b>{row.member.name}</b>
                  <small>{row.member.role}</small>
                </span>
              </button>
              <span className="monthly-board-activities">
                {formatNumber(row.activities)} فعالیت
              </span>
              <strong className="monthly-board-points">
                {formatNumber(row.points)} <small>امتیاز</small>
              </strong>
            </div>
          ))}
        </div>
        {!rows.length && (
          <p className="monthly-board-empty">هنوز امتیازی برای این ماه ثبت نشده است.</p>
        )}
      </section>

      <p className="monthly-board-note">
        افرادی که امتیاز یکسان دارند در یک رتبه قرار گرفته‌اند؛ امتیازهای این صفحه در جدول کلی اعضا هم منظور شده‌اند.
      </p>
    </main>
  );
}
