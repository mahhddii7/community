import { useEffect, useState } from "react";
import { api } from "../services/api";
export function useMembers() {
  const [data, setData] = useState([]);
  useEffect(() => {
    api.getMembers().then(setData);
  }, []);
  const add = async (item) => {
    const created = await api.addMember(item);
    setData((x) => [created, ...x]);
  };
  return { members: data, add };
}
