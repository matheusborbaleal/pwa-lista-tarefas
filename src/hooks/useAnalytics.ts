import { getAnalytics, logEvent, Analytics } from "firebase/analytics";
import { app } from "../../utils/firebase";

let analyticsInstance: Analytics | null = null;

if (typeof window !== "undefined") {
  analyticsInstance = getAnalytics(app);
}

export const useAnalytics = () => {
  const log = (eventName: string, eventParams?: { [key: string]: any }) => {
    if (analyticsInstance) {
      logEvent(analyticsInstance, eventName, eventParams);
    } else {
      console.warn("Analytics não está disponível.");
    }
  };

  return { log };
};
