import { createInstance } from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { MantineProvider } from "@mantine/core";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import App from "./App";
import ru from "./locales/ru.js";

const init = async (socket) => {
  const queryClient = new QueryClient();
  const i18n = createInstance();
  await i18n.use(initReactI18next).init({
    lng: "ru",
    fallbackLng: "ru",
    supportedLngs: ["ru"],
    resources: { ru },
    interpolation: { escapeValue: false },
  });
  document.title = i18n.t("app.name");

  return (
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <MantineProvider>
          <App socket={socket} />
        </MantineProvider>
      </QueryClientProvider>
    </I18nextProvider>
  );
};

export default init;
