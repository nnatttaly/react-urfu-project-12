import { createNotificationsStore, notifications } from "@mantine/notifications";
import * as Sentry from "@sentry/react";

export default function createAppNotifications(t) {
  const store = createNotificationsStore();

  function showNotification(key, options = {}) {
    return notifications.show({
      message: t(key),
      radius: "md",
      closeButtonProps: { "aria-label": t("common.close") },
      classNames: { description: "notification-message" },
      ...options,
    }, store);
  }

  function showErrorNotification(error, key = "notifications.networkError") {
    if (error?.status >= 500) Sentry.captureException(error);

    const messageKey = !navigator.onLine || error instanceof TypeError
      ? "notifications.networkError"
      : key;

    return showNotification(messageKey, {
      id: messageKey,
      color: "red",
      autoClose: messageKey === "notifications.networkError" ? false : 4000,
    });
  }

  function hideNetworkError() {
    notifications.hide("notifications.networkError", store);
  }

  return { store, showNotification, showErrorNotification, hideNetworkError };
}
