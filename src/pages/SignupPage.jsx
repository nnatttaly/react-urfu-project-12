import { hasLength, isNotEmpty, matchesField, useForm } from "@mantine/form";
import { Button, PasswordInput, Stack, Text, TextInput } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { signup } from "../api/auth.js";
import { useAuthStore } from "../store/authStore.js";
import routes from "../routes.js";
import avatar from "../assets/avatar_1.jpg";
import useAppNotifications from "../hooks/useAppNotifications.js";

export default function SignupPage() {
  const { t } = useTranslation();
  const { showErrorNotification } = useAppNotifications();
  const setAuthData = useAuthStore((state) => state.setAuthData);
  const navigate = useNavigate();
  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      username: "",
      password: "",
      confirmPassword: "",
    },
    validate: {
      username: hasLength(
        { min: 3, max: 20 },
        t("validation.length", { min: 3, max: 20 }),
      ),
      password: hasLength({ min: 6 }, t("validation.minLength", { min: 6 })),
      confirmPassword: (value, values) =>
        isNotEmpty(t("validation.confirmPasswordRequired"))(value) ||
        matchesField("password", t("validation.passwordsMatch"))(value, values),
    },
  });

  async function handleSignup({ username, password }) {
    if (form.submitting) return;

    try {
      const user = await signup({ username: username.trim(), password });
      setAuthData(user.token, user.username);
      navigate(routes.home, { replace: true });
    } catch (error) {
      if (error.status === 409) {
        form.setFieldError("username", t("signup.errors.userExists"));
      } else {
        showErrorNotification(error, "signup.errors.network");
        form.setFieldError(
          "submit",
          t("signup.errors.network"),
        );
      }
    }
  }

  return (
    <section className="auth-card" aria-labelledby="signup-title">
      <div className="auth-content">
        <img className="auth-avatar" src={avatar} alt="" />
        <form onSubmit={form.onSubmit(handleSignup)}>
          <Stack gap="lg">
            <h1 id="signup-title">{t("signup.title")}</h1>
            <TextInput
              label={t("auth.username")}
              name="username"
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
              name="password"
              size="md"
              autoComplete="new-password"
              disabled={form.submitting}
              key={form.key("password")}
              {...form.getInputProps("password")}
            />
            <PasswordInput
              label={t("auth.confirmPassword")}
              visibilityToggleButtonProps={{
                "aria-label": t("auth.togglePasswordVisibility"),
              }}
              name="confirmPassword"
              size="md"
              autoComplete="new-password"
              disabled={form.submitting}
              key={form.key("confirmPassword")}
              {...form.getInputProps("confirmPassword")}
            />
            {form.errors.submit && (
              <Text c="red" role="alert">{form.errors.submit}</Text>
            )}
            <Button
              type="submit"
              variant="outline"
              size="md"
              fullWidth
              loading={form.submitting}
            >
              {t("signup.submit")}
            </Button>
          </Stack>
        </form>
      </div>
    </section>
  );
}
