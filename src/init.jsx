import { createInstance } from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import {
  QueryClient,
  QueryClientProvider,
  QueryCache,
} from "@tanstack/react-query";
import App from "./App";
import ru from "./locales/ru.js";
import { showErrorNotification } from "./notifications.js";

const init = async (socket) => {
  const i18n = createInstance();
  await i18n.use(initReactI18next).init({
    lng: "ru",
    fallbackLng: "ru",
    supportedLngs: ["ru"],
    resources: { ru },
    interpolation: { escapeValue: false },
  });
  document.title = i18n.t("app.name");
  const queryClient = new QueryClient({
    queryCache: new QueryCache({
      onError: (error) =>
        showErrorNotification(i18n.t, error, "notifications.loadError"),
    }),
  });

  return (
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <MantineProvider>
          <Notifications
            position="bottom-right"
            containerWidth={560}
            limit={3}
            classNames={{ notification: "app-notification" }}
          />
          <App socket={socket} />
        </MantineProvider>
      </QueryClientProvider>
    </I18nextProvider>
  );
};

export default init;
