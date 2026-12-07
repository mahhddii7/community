import { useState } from "react";
import Modal from "../common/Modal";
import Button from "../common/Button";
export default function CreateActivityModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState({
    title: "",
    type: "talk",
    date: "",
    points: 100,
  });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!form.title) return;
    onCreate({ ...form, points: Number(form.points) });
    setForm({ title: "", type: "talk", date: "", points: 100 });
    onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title="ایجاد فعالیت">
      <form onSubmit={submit} className="form">
        <label>
          عنوان
          <input
            name="title"
            value={form.title}
            onChange={change}
            placeholder="عنوان فعالیت"
          />
        </label>
        <label>
          نوع
          <select name="type" value={form.type} onChange={change}>
            <option value="talk">ارائه کوتاه</option>
            <option value="problem">حل مسئله</option>
            <option value="showcase">نمایش پروژه</option>
            <option value="experience">اشتراک تجربه</option>
            <option value="challenge">چالش</option>
          </select>
        </label>
        <div className="form-row">
          <label>
            تاریخ
            <input
              name="date"
              value={form.date}
              onChange={change}
              placeholder="۱۴۰۵/۰۷/۲۰"
            />
          </label>
          <label>
            امتیاز
            <input
              type="number"
              name="points"
              value={form.points}
              onChange={change}
            />
          </label>
        </div>
        <Button type="submit">ایجاد فعالیت</Button>
      </form>
    </Modal>
  );
}
