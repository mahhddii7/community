import { ArrowLeft, CalendarDays, Trophy, TrendingUp, UsersRound } from "lucide-react";
import SectionHeading from "./SectionHeading";

const monthNames = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

function latinDigits(value) {
  return String(value).replace(/[۰-۹٠-٩]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String.fromCharCode(code >= 0x06f0 ? code - 0x06f0 + 48 : code - 0x0660 + 48);
  });
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString("fa-IR");
}

function getReport(community, activities) {
  const [currentMonthName, currentYearText] = String(community?.cycle || "دی ۱۴۰۵").trim().split(/\s+/);
  const currentMonthIndex = monthNames.indexOf(currentMonthName);
  const currentYear = Number(latinDigits(currentYearText || "۱۴۰۵")) || 1405;
  const previousMonthIndex = currentMonthIndex > 0 ? currentMonthIndex - 1 : 11;
  const previousYear = currentMonthIndex === 0 ? currentYear - 1 : currentYear;
  const monthNumber = String(previousMonthIndex + 1).padStart(2, "0");
  const prefix = String(previousYear) + "/" + monthNumber;
  const reportActivities = (activities || [])
    .filter((activity) => latinDigits(activity.date || "").startsWith(prefix))
    .sort((a, b) => latinDigits(a.date).localeCompare(latinDigits(b.date)));

  const participationTotal = reportActivities.reduce(
    (total, activity) => total + Number(activity.participants || 0),
    0,
  );

  return {
    period: monthNames[previousMonthIndex] + " " + formatNumber(previousYear),
    activities: reportActivities,
    participationTotal,
    average: reportActivities.length
      ? Math.round(participationTotal / reportActivities.length)
      : 0,
    peak: reportActivities.reduce(
      (best, activity) => Math.max(best, Number(activity.participants || 0)),
      0,
    ),
  };
}

function ParticipationBars({ activities }) {
  const maxParticipants = Math.max(
    1,
    ...activities.map((activity) => Number(activity.participants || 0)),
  );

  if (!activities.length) {
    return <p className="report-empty">برای این ماه فعالیتی ثبت نشده است.</p>;
  }

  return (
    <div className="report-bars">
      {activities.map((activity, index) => {
        const width = Math.max(8, (Number(activity.participants || 0) / maxParticipants) * 100);
        return (
          <div className="report-bar-row" key={activity.id}>
            <div className="report-bar-label">
              <span>مرحلهٔ {formatNumber(index + 1)}</span>
              <b>{formatNumber(activity.participants)} نفر</b>
            </div>
            <div className="report-bar-track">
              <span style={{ width: width + "%" }} />
            </div>
            <small>{activity.title}</small>
          </div>
        );
      })}
    </div>
  );
}

export default function PreviousMonthReport({
  activities,
  community,
  compact = false,
  onViewAll,
}) {
  const report = getReport(community, activities);
  const events = report.activities;

  if (compact) {
    return (
      <section className="surface previous-month-preview">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">مرور ماه گذشته · {report.period}</span>
            <h3>گزارش ماه قبل</h3>
          </div>
          <button className="text-button" type="button" onClick={onViewAll}>
            گزارش کامل <ArrowLeft size={15} />
          </button>
        </div>
        <div className="preview-report-summary">
          <div className="preview-report-total">
            <span>مجموع مشارکت‌های ثبت‌شده</span>
            <strong>{formatNumber(report.participationTotal)}</strong>
            <small>{formatNumber(events.length)} مرحله مسابقه</small>
          </div>
          <div className="preview-report-average">
            <span>میانگین هر مرحله</span>
            <b>{formatNumber(report.average)}</b>
            <small>مشارکت</small>
          </div>
        </div>
        <ParticipationBars activities={events} />
        <p className="preview-report-note">
          مجموع حضور در مرحله‌هاست؛ شرکت در چند مرحله جداگانه شمرده می‌شود.
        </p>
      </section>
    );
  }

  return (
    <main className="inner-page monthly-report-page">
      <SectionHeading
        eyebrow={"MONTHLY RECAP · " + report.period}
        title="گزارش ماه قبل"
        description="مروری بر فعالیت‌ها و میزان مشارکت ثبت‌شده در ماه گذشته."
      />

      <section className="report-hero">
        <div className="report-hero-copy">
          <span className="report-period">
            <CalendarDays size={15} /> {report.period}
          </span>
          <h3>مشارکت جمعی در طول ماه</h3>
          <p>
            در {formatNumber(events.length)} مرحلهٔ برگزارشده، مجموعاً{" "}
            {formatNumber(report.participationTotal)} مشارکت ثبت شد.
          </p>
        </div>
        <div className="report-hero-total">
          <span>کل مشارکت‌های ثبت‌شده</span>
          <strong>{formatNumber(report.participationTotal)}</strong>
          <small>مجموع حضور در همهٔ مرحله‌ها</small>
        </div>
      </section>

      <div className="report-stat-grid">
        <article className="report-stat-card">
          <span className="report-stat-icon report-stat-icon-green"><Trophy size={19} /></span>
          <small>مرحله‌های برگزارشده</small>
          <strong>{formatNumber(events.length)}</strong>
        </article>
        <article className="report-stat-card">
          <span className="report-stat-icon report-stat-icon-gold"><UsersRound size={19} /></span>
          <small>مشارکت ثبت‌شده</small>
          <strong>{formatNumber(report.participationTotal)}</strong>
        </article>
        <article className="report-stat-card">
          <span className="report-stat-icon report-stat-icon-soft"><TrendingUp size={19} /></span>
          <small>میانگین مشارکت هر مرحله</small>
          <strong>{formatNumber(report.average)}</strong>
        </article>
      </div>

      <div className="report-details-grid">
        <section className="surface report-events">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">فعالیت‌های ثبت‌شده</span>
              <h3>مسابقه‌های ماه</h3>
            </div>
            <span className="report-month-badge">{report.period}</span>
          </div>
          {events.length ? (
            <div className="report-event-list">
              {events.map((activity, index) => (
                <article className="report-event-row" key={activity.id}>
                  <span className="report-event-index">{String(index + 1).padStart(2, "0")}</span>
                  <div className="report-event-main">
                    <div className="report-event-title">
                      <h4>{activity.title}</h4>
                      <span>{activity.date}</span>
                    </div>
                    <p>{activity.description}</p>
                    <small>پاداش اعلام‌شده: {formatNumber(activity.points)} امتیاز</small>
                  </div>
                  <div className="report-event-count">
                    <b>{formatNumber(activity.participants)}</b>
                    <small>مشارکت</small>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="report-empty">برای این ماه فعالیتی ثبت نشده است.</p>
          )}
        </section>

        <section className="surface report-trend">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">روند حضور</span>
              <h3>مقایسهٔ مرحله‌ها</h3>
            </div>
            <span className="report-trend-icon"><TrendingUp size={18} /></span>
          </div>
          <ParticipationBars activities={events} />
          <div className="report-peak">
            <span>بیشترین مشارکت در یک مرحله</span>
            <strong>{formatNumber(report.peak)} نفر</strong>
          </div>
        </section>
      </div>

      <p className="report-footnote">
        مشارکت‌ها مجموع حضور ثبت‌شده در هر مرحله است؛ فردی که در چند مرحله شرکت کرده، در هر مرحله یک‌بار شمرده شده است.
      </p>
    </main>
  );
}
