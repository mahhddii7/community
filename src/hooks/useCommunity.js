import { useState } from "react";
import { defaultCommunity } from "../data/mockCommunity";
export function useCommunity() {
  const [community, setCommunity] = useState(defaultCommunity);
  return { community, setCommunity };
}
