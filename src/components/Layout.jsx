import { Button } from "@mantine/core";
import { useQueryClient } from "@tanstack/react-query";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore.js";
import { useChatStore } from "../store/chatStore.js";
import routes from "../routes.js";

export default function Layout() {
  const token = useAuthStore((state) => state.token);
  const clearAuthData = useAuthStore((state) => state.clearAuthData);
  const resetChat = useChatStore((state) => state.resetChat);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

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
        <Link to={routes.home}>Hexlet Chat</Link>
        {token && (
          <Button variant="outline" onClick={handleLogout}>Выйти</Button>
        )}
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
