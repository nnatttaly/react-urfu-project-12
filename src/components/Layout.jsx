import { Button } from "@mantine/core";
import { useQueryClient } from "@tanstack/react-query";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "../store/authStore.js";
import { useChatStore } from "../store/chatStore.js";
import routes from "../routes.js";
import useNetworkNotifications from "../hooks/useNetworkNotifications.js";

export default function Layout({ socket }) {
  const { t } = useTranslation();
  const token = useAuthStore((state) => state.token);
  const clearAuthData = useAuthStore((state) => state.clearAuthData);
  const resetChat = useChatStore((state) => state.resetChat);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  useNetworkNotifications(socket);

  async function handleLogout() {
    clearAuthData();
    resetChat();
    await queryClient.cancelQueries();
    queryClient.clear();
    navigate(routes.login, { replace: true });
  }

  return (
    <div className="app">
      <header className="header">
        <Link to={routes.home}>{t("app.name")}</Link>
        {import.meta.env.VITE_SENTRY_TEST === "true" && (
          <Button
            variant="outline"
            onClick={() => {
              throw new Error("Ошибочка)");
            }}
          >
            {t("monitoring.testError")}
          </Button>
        )}
        {token && (
          <Button variant="outline" onClick={handleLogout}>{t("app.logout")}</Button>
        )}
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
