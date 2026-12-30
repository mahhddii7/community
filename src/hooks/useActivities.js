import { useEffect, useState } from "react";
import { api } from "../services/api";
export function useActivities() {
  const [data, setData] = useState([]);
  useEffect(() => {
    api.getActivities().then(setData);
  }, []);
  const create = async (item) => {
    const created = await api.createActivity(item);
    setData((x) => [created, ...x]);
  };
  return { activities: data, create };
}
