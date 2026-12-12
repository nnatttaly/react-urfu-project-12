import { useForm } from "@mantine/form";
import { Button, PasswordInput, Stack, TextInput } from "@mantine/core";
import { Link, useNavigate } from "react-router-dom";
import { Trans, useTranslation } from "react-i18next";
import { login } from "../api/auth.js";
import { useAuthStore } from "../store/authStore.js";
import routes from "../routes.js";
import avatar from "../assets/avatar.jpg";
import useAppNotifications from "../hooks/useAppNotifications.js";

export default function LoginPage() {
  const { t } = useTranslation();
  const { showErrorNotification } = useAppNotifications();
  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      username: "",
      password: "",
    },
    validate: {
      username: (value) =>
        value.length === 0 ? t("validation.usernameRequired") : null,
      password: (value) =>
        value.length === 0 ? t("validation.passwordRequired") : null,
    },
  });

  const setAuthData = useAuthStore((state) => state.setAuthData);
  const navigate = useNavigate();

  async function handleLogin({ username, password }) {
    if (form.submitting) return;

    try {
      const { token } = await login({ username, password });
      setAuthData(token, username);
      navigate(routes.home, { replace: true });
    } catch (error) {
      if (error.status !== 401) {
        showErrorNotification(error, "login.errors.network");
      }
      form.setFieldError(
        "password",
        error.status === 401
          ? t("login.errors.invalidCredentials")
          : t("login.errors.network"),
      );
    }
  }

  return (
    <section className="auth-card" aria-labelledby="login-title">
      <div className="auth-content">
        <img className="auth-avatar" src={avatar} alt="" />
        <form onSubmit={form.onSubmit(handleLogin)}>
          <Stack gap="lg">
            <h1 id="login-title">{t("login.title")}</h1>
            <TextInput
              label={t("login.username")}
              size="md"
              autoComplete="username"
              disabled={form.submitting}
              autoFocus
              key={form.key("username")}
              {...form.getInputProps("username")}
            />

            <PasswordInput
              label={t("auth.password")}
              visibilityToggleButtonProps={{
                "aria-label": t("auth.togglePasswordVisibility"),
              }}
              size="md"
              autoComplete="current-password"
              disabled={form.submitting}
              key={form.key("password")}
              {...form.getInputProps("password")}
            />

            <Button
              type="submit"
              variant="outline"
              size="md"
              fullWidth
              loading={form.submitting}
            >
              {t("login.submit")}
            </Button>
          </Stack>
        </form>
      </div>
      <footer className="auth-footer">
        <Trans
          i18nKey="login.signupPrompt"
          components={{ signupLink: <Link to={routes.signup} /> }}
        />
      </footer>
    </section>
  );
}
