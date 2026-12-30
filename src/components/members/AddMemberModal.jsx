import { useState } from "react";
import Modal from "../common/Modal";
import Button from "../common/Button";
export default function AddMemberModal({ open, onClose, onAdd }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("Frontend Developer");
  const submit = (e) => {
    e.preventDefault();
    if (!name) return;
    onAdd({ name, role });
    setName("");
    onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title="افزودن عضو">
      <form onSubmit={submit} className="form">
        <label>
          نام
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="نام و نام خانوادگی"
          />
        </label>
        <label>
          سمت
          <input value={role} onChange={(e) => setRole(e.target.value)} />
        </label>
        <Button type="submit">افزودن عضو</Button>
      </form>
    </Modal>
  );
}
