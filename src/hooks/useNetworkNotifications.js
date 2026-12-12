import { useEffect } from "react";
import useAppNotifications from "./useAppNotifications.js";

export default function useNetworkNotifications(socket) {
  const { showErrorNotification, hideNetworkError } = useAppNotifications();

  useEffect(() => {
    const showNetworkError = () => showErrorNotification();
    const handleConnected = () => {
      if (navigator.onLine && socket.connected) {
        hideNetworkError();
      }
    };

    if (!navigator.onLine) showNetworkError();

    window.addEventListener("offline", showNetworkError);
    window.addEventListener("online", handleConnected);
    socket.on("disconnect", showNetworkError);
    socket.on("connect_error", showNetworkError);
    socket.on("connect", handleConnected);

    return () => {
      window.removeEventListener("offline", showNetworkError);
      window.removeEventListener("online", handleConnected);
      socket.off("disconnect", showNetworkError);
      socket.off("connect_error", showNetworkError);
      socket.off("connect", handleConnected);
    };
  }, [socket, showErrorNotification, hideNetworkError]);
}
