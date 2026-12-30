import { useCommunity } from "../hooks/useCommunity";
import Button from "../components/common/Button";
export default function SettingsPage() {
  const { community, setCommunity } = useCommunity();
  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">Community Configuration</span>
          <h2>تنظیمات انجمن</h2>
          <p>اطلاعات انجمن مستقل از هسته سیستم مدیریت می‌شود.</p>
        </div>
      </div>
      <div className="settings panel">
        <label>
          نام انجمن
          <input
            value={community.name}
            onChange={(e) =>
              setCommunity({ ...community, name: e.target.value })
            }
          />
        </label>
        <label>
          توضیحات
          <textarea
            value={community.description}
            onChange={(e) =>
              setCommunity({ ...community, description: e.target.value })
            }
          />
        </label>
        <Button>ذخیره تنظیمات</Button>
      </div>
    </div>
  );
}
