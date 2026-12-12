import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { notifications } from "@mantine/notifications";
import { showErrorNotification } from "../notifications.js";

export default function useNetworkNotifications(socket) {
  const { t } = useTranslation();

  useEffect(() => {
    const showNetworkError = () => showErrorNotification(t);
    const hideNetworkError = () => {
      if (navigator.onLine && socket.connected) {
        notifications.hide("notifications.networkError");
      }
    };

    if (!navigator.onLine) showNetworkError();

    window.addEventListener("offline", showNetworkError);
    window.addEventListener("online", hideNetworkError);
    socket.on("disconnect", showNetworkError);
    socket.on("connect_error", showNetworkError);
    socket.on("connect", hideNetworkError);

    return () => {
      window.removeEventListener("offline", showNetworkError);
      window.removeEventListener("online", hideNetworkError);
      socket.off("disconnect", showNetworkError);
      socket.off("connect_error", showNetworkError);
      socket.off("connect", hideNetworkError);
    };
  }, [socket, t]);
}
