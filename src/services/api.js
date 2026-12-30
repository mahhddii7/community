import { activities as initialActivities } from "../data/mockActivities";
import { members as initialMembers } from "../data/mockMembers";
let activities = [...initialActivities];
let members = [...initialMembers];
export const api = {
  getActivities: async () => activities,
  getMembers: async () => members,
  createActivity: async (activity) => {
    const item = {
      ...activity,
      id: Date.now(),
      participants: 0,
      status: "open",
    };
    activities = [item, ...activities];
    return item;
  },
  addMember: async (member) => {
    const item = {
      ...member,
      id: Date.now(),
      points: 0,
      activities: 0,
      initials: member.name
        .split(" ")
        .map((x) => x[0])
        .join("‌"),
    };
    members = [item, ...members];
    return item;
  },
};
