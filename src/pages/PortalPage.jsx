import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  CalendarDays,
  CheckCircle2,
  Code2,
  HeartHandshake,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Trophy,
  UsersRound,
  X,
} from "lucide-react";
import { community } from "../data/community";
import { members } from "../data/members";
import { activities } from "../data/activities";
import MemberSearch from "../components/portal/MemberSearch";
import ActivityList from "../components/portal/ActivityList";
import PointsRules from "../components/portal/PointsRules";
import MemberProfileModal from "../components/portal/MemberProfileModal";
import SectionHeading from "../components/portal/SectionHeading";
import TopThreeCards from "../components/portal/TopThreeCards";
import PreviousMonthReport from "../components/portal/PreviousMonthReport";
import MonthlyLeaderboard from "../components/portal/MonthlyLeaderboard";

export default function PortalPage() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [view, setView] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const sortedMembers = useMemo(
    () => [...members].sort((a, b) => b.points - a.points),
    [],
  );
  const totalPoints = members.reduce((sum, m) => sum + m.points, 0);
  const activeActivities = activities.filter(
    (a) => a.status !== "completed",
  ).length;
  const navItems = [
    { id: "home", label: "خانه" },
    { id: "leaderboard", label: "جدول امتیازها" },
    { id: "activities", label: "فعالیت‌ها" },
    { id: "rules", label: "قوانین امتیازدهی" },
    { id: "report", label: "گزارش ماه قبل" },
    { id: "monthlyLeaderboard", label: "لیدربورد ماه جاری" },
  ];
  const navigate = (id) => {
    setView(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="portal" dir="rtl">
      <header className="site-header">
        <a
          className="site-brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigate("home");
          }}
        >
          <span className="brand-mark">
            <Code2 size={22} />
          </span>
          <span>
            <b>{community.name}</b>
            <small>{community.subtitle}</small>
          </span>
        </a>
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="باز کردن منو"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`site-nav ${menuOpen ? "nav-open" : ""}`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={view === item.id ? "nav-active" : ""}
              onClick={() => navigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="header-cycle">
          <span className="live-dot" />
          {community.cycle}
        </div>
      </header>
      {view === "home" && (
        <>
          <main>
            <section className="hero-section">
              <div className="hero-glow hero-glow-one" />
              <div className="hero-glow hero-glow-two" />
              <div className="hero-copy">
                <span className="hero-kicker">
                  <Sparkles size={14} /> جامعه‌ای برای رشد جمعی
                </span>
                <h1>
                  دانش وقتی ارزشمندتره
                  <br />
                  <em>که به اشتراک گذاشته بشه.</em>
                </h1>
                <p>
                  {community.description}. مشارکت‌هات رو ببین، از تجربه
                  هم‌تیمی‌هات یاد بگیر و در ساختن جامعه‌ای فعال‌تر نقش داشته
                  باش.
                </p>
                <div className="hero-actions">
                  <button
                    className="primary-button"
                    onClick={() =>
                      document.getElementById("member-search")?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      })
                    }
                  >
                    مشاهده امتیاز من <ArrowLeft size={17} />
                  </button>
                  <button
                    className="hero-link"
                    onClick={() => navigate("activities")}
                  >
                    فعالیت‌های انجمن <ArrowUpLeft size={16} />
                  </button>
                </div>
                <div className="hero-trust">
                  <ShieldCheck size={15} />
                  <span>
                    اطلاعات برای مشاهده اعضای انجمن · آخرین به‌روزرسانی{" "}
                    {community.lastUpdated}
                  </span>
                </div>
              </div>
              <div className="hero-art">
                <div className="orbit orbit-a" />
                <div className="orbit orbit-b" />
                <div className="hero-code-card">
                  <div className="code-window-top">
                    <span />
                    <span />
                    <span />
                    <small>community.jsx</small>
                  </div>
                  <div className="code-lines">
                    <span>
                      <i>01</i>
                      <b>const</b> community = {"{"}
                    </span>
                    <span>
                      <i>02</i>&nbsp;&nbsp;learning: <strong>'together'</strong>
                      ,
                    </span>
                    <span>
                      <i>03</i>&nbsp;&nbsp;sharing: <strong>true</strong>,
                    </span>
                    <span>
                      <i>04</i>&nbsp;&nbsp;impact: <strong>'growing'</strong>
                    </span>
                    <span>
                      <i>05</i>
                      {"}"}
                    </span>
                  </div>
                  <div className="code-card-footer">
                    <span>
                      <CheckCircle2 size={14} /> مشارکت ثبت شد
                    </span>
                    <b>+۸ امتیاز</b>
                  </div>
                </div>
                <div className="floating-badge badge-top">
                  <Trophy size={16} />
                  <span>
                    <b>امتیاز و پیشرفت</b>
                    <small>شفاف و قابل مشاهده</small>
                  </span>
                </div>
                <div className="floating-badge badge-bottom">
                  <HeartHandshake size={17} />
                  <span>
                    <b>یادگیری جمعی</b>
                    <small>یک جامعه، تجربه‌های بیشتر</small>
                  </span>
                </div>
              </div>
            </section>
            <section className="metrics-strip">
              <div className="metric-item">
                <span className="metric-icon">
                  <UsersRound size={18} />
                </span>
                <div>
                  <strong>{members.length.toLocaleString("fa-IR")}</strong>
                  <small>عضو ثبت‌شده</small>
                </div>
              </div>
              <div className="metric-item">
                <span className="metric-icon">
                  <Trophy size={18} />
                </span>
                <div>
                  <strong>{totalPoints.toLocaleString("fa-IR")}</strong>
                  <small>امتیاز ثبت‌شده</small>
                </div>
              </div>
              <div className="metric-item">
                <span className="metric-icon">
                  <CalendarDays size={18} />
                </span>
                <div>
                  <strong>{activeActivities.toLocaleString("fa-IR")}</strong>
                  <small>فعالیت جاری و پیش‌رو</small>
                </div>
              </div>
              <div className="metric-note">
                <span className="live-dot" /> داده‌ها به‌صورت دوره‌ای توسط
                نماینده انجمن به‌روزرسانی می‌شوند.
              </div>
            </section>
            <section className="portal-section top-three-section">
              <TopThreeCards
                members={members}
                onSelect={setSelectedMember}
                onViewAll={() => navigate("leaderboard")}
                onViewMonthly={() => navigate("monthlyLeaderboard")}
              />
            </section>
            <section
              className="portal-section search-section"
              id="member-search"
            >
              <MemberSearch members={members} onSelect={setSelectedMember} />
              <div className="search-help">
                <span>؟</span> نامت رو پیدا نمی‌کنی یا امتیازت درست نیست؟ با
                نماینده انجمن هماهنگ کن.
              </div>
            </section>
            <section className="portal-section">
              <div className="content-grid">
                <PreviousMonthReport
                  activities={activities}
                  community={community}
                  compact
                  onViewAll={() => navigate("report")}
                />
                <div className="side-column">
                  <div className="join-card">
                    <span className="join-icon">
                      <MessageCircle size={20} />
                    </span>
                    <h3>مشارکت تو مهمه</h3>
                    <p>
                      لازم نیست ارائه‌دهنده باشی. یک پاسخ مفید، یک تجربه کوتاه
                      یا کمک به حل یک مسئله هم می‌تونه شروع خوبی باشه.
                    </p>
                    <button
                      className="join-link"
                      onClick={() => navigate("rules")}
                    >
                      روش‌های مشارکت <ArrowLeft size={15} />
                    </button>
                  </div>
                  <div className="quote-card">
                    <span>“</span>
                    <p>
                      قرار نیست همه‌چیز رو بدونیم؛ قراره چیزهایی که می‌دونیم رو
                      با هم به اشتراک بذاریم.
                    </p>
                    <small>اصل انجمن فرانت‌اند</small>
                  </div>
                </div>
              </div>
            </section>
            <section className="portal-section activities-section">
              <ActivityList
                activities={activities}
                compact
                onViewAll={() => navigate("activities")}
              />
            </section>
            <section className="portal-section">
              <PointsRules />
            </section>
          </main>
        </>
      )}
      {view === "leaderboard" && (
        <main className="inner-page">
          <SectionHeading
            eyebrow="RECOGNITION & CONTRIBUTION"
            title="جدول امتیاز اعضا"
            description="رتبه‌بندی بر اساس مجموع امتیازهای ثبت‌شده در فعالیت‌های انجمن."
          />
          <div className="surface full-leaderboard">
            <div className="leaderboard-table-head">
              <span>رتبه</span>
              <span>عضو</span>
              <span>مشارکت</span>
              <span>امتیاز</span>
            </div>
            {sortedMembers.map((m, i) => (
              <div className="leaderboard-table-row" key={m.id}>
                <span className={`table-rank ${i < 3 ? "top-rank" : ""}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <button
                  className="table-member"
                  onClick={() => setSelectedMember(m)}
                >
                  <span className="avatar">{m.initials}</span>
                  <span>
                    <b>{m.name}</b>
                    <small>{m.role}</small>
                  </span>
                </button>
                <span className="table-activities">
                  {m.activities.toLocaleString("fa-IR")} فعالیت
                </span>
                <strong className="table-points">
                  {m.points.toLocaleString("fa-IR")} <small>امتیاز</small>
                </strong>
              </div>
            ))}
          </div>
          <p className="page-disclaimer">
            <ShieldCheck size={15} /> امتیازها به‌صورت دستی ثبت می‌شوند و ممکن
            است با فاصله زمانی به‌روزرسانی شوند.
          </p>
        </main>
      )}
      {view === "activities" && (
        <main className="inner-page">
          <SectionHeading
            eyebrow="LEARN · SHARE · BUILD"
            title="فعالیت‌های انجمن"
            description="فرصت‌هایی برای یادگیری، تبادل تجربه و مشارکت در جامعه فرانت‌اند."
          />
          <ActivityList activities={activities} />
          <div className="activity-callout">
            <Sparkles size={20} />
            <div>
              <b>ایده‌ای برای فعالیت بعدی داری؟</b>
              <p>
                موضوع یا مسئله‌ای که دوست داری با بقیه بررسی بشه رو با نماینده
                انجمن در میون بذار.
              </p>
            </div>
          </div>
        </main>
      )}
      {view === "rules" && (
        <main className="inner-page">
          <SectionHeading
            eyebrow="POINTS & GUIDELINES"
            title="راهنمای مشارکت و امتیازدهی"
            description="هدف امتیازها تشویق مشارکت مفید است، نه رقابت صرف برای جمع‌کردن عدد بیشتر."
          />
          <div className="rules-intro-grid">
            <div className="rules-intro-card">
              <span>
                <HeartHandshake size={22} />
              </span>
              <h3>هر مشارکتی ارزشمنده</h3>
              <p>
                برای مشارکت لازم نیست متخصص یا سخنران باشی. پرسیدن سؤال خوب و
                کمک به هم‌تیمی‌ها هم بخشی از یادگیری جمعیه.
              </p>
            </div>
            <div className="rules-intro-card">
              <span>
                <ShieldCheck size={22} />
              </span>
              <h3>امتیازدهی شفاف</h3>
              <p>
                امتیازها توسط نماینده انجمن بررسی و ثبت می‌شوند. در صورت ابهام،
                امکان پیگیری و اصلاح وجود دارد.
              </p>
            </div>
          </div>
          <PointsRules />
          <div className="rules-footnote">
            <b>توجه:</b> این امتیازها برای شناخت و تشویق مشارکت در انجمن هستند و
            به‌تنهایی معیار ارزیابی عملکرد شغلی محسوب نمی‌شوند.
          </div>
        </main>
      )}
      {view === "report" && (
        <PreviousMonthReport activities={activities} community={community} />
      )}
      {view === "monthlyLeaderboard" && (
        <MonthlyLeaderboard onSelectMember={setSelectedMember} />
      )}
      <footer className="site-footer">
        <div className="footer-brand">
          <span className="brand-mark">
            <Code2 size={20} />
          </span>
          <div>
            <b>{community.name}</b>
            <small>ساخته‌شده برای رشد جمعی</small>
          </div>
        </div>
        <span className="footer-updated">
          آخرین به‌روزرسانی: {community.lastUpdated}
        </span>
        <span className="footer-credit">{community.subtitle}</span>
      </footer>
      <MemberProfileModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </div>
  );
}
