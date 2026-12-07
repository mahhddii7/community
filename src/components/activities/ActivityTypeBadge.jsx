import Badge from "../common/Badge";
import { activityTypes } from "../../utils/constants";
export default function ActivityTypeBadge({ type }) {
  return <Badge>{activityTypes[type] || type}</Badge>;
}
