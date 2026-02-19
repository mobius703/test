import { useEffect, useState } from "react";
import { subscribeScreenLock } from "./apiClient";

export const useScreenLock = () => {
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeScreenLock(setIsLocked);
    return unsubscribe;
  }, []);

  return isLocked;
};
