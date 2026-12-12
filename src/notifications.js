import { notifications } from "@mantine/notifications";
import * as Sentry from "@sentry/react";

export function showNotification(t, key, options = {}) {
  return notifications.show({
    message: t(key),
    radius: "md",
    closeButtonProps: { "aria-label": t("common.close") },
    classNames: { description: "notification-message" },
    ...options,
  });
}

export function showErrorNotification(t, error, key = "notifications.networkError") {
  if (error?.status >= 500) Sentry.captureException(error);

  const messageKey =
    !navigator.onLine || error instanceof TypeError
      ? "notifications.networkError"
      : key;

  return showNotification(t, messageKey, {
    id: messageKey,
    color: "red",
    autoClose: messageKey === "notifications.networkError" ? false : 4000,
  });
}
