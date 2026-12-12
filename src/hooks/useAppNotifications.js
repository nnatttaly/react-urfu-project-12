import { useAppContext } from "../context/AppContext.js";

export default function useAppNotifications() {
  return useAppContext().notifications;
}
