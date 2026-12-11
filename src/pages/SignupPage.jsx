import { hasLength, isNotEmpty, matchesField, useForm } from "@mantine/form";
import { Button, PasswordInput, Stack, Text, TextInput } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { signup } from "../api/auth.js";
import { useAuthStore } from "../store/authStore.js";
import routes from "../routes.js";
import avatar from "../assets/avatar_1.jpg";

export default function SignupPage() {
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
      username: hasLength({ min: 3, max: 20 }, "От 3 до 20 символов"),
      password: hasLength({ min: 6 }, "Не менее 6 символов"),
      confirmPassword: (value, values) =>
        isNotEmpty("Подтвердите пароль")(value) ||
        matchesField("password", "Пароли должны совпадать")(value, values),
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
        form.setFieldError("username", "Такой пользователь уже существует");
      } else {
        form.setFieldError(
          "submit",
          "Не удалось зарегистрироваться. Попробуйте ещё раз.",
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
            <h1 id="signup-title">Регистрация</h1>
            <TextInput
              label="Имя пользователя"
              name="username"
              size="md"
              autoComplete="username"
              disabled={form.submitting}
              autoFocus
              key={form.key("username")}
              {...form.getInputProps("username")}
            />
            <PasswordInput
              label="Пароль"
              name="password"
              size="md"
              autoComplete="new-password"
              disabled={form.submitting}
              key={form.key("password")}
              {...form.getInputProps("password")}
            />
            <PasswordInput
              label="Подтвердите пароль"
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
              Зарегистрироваться
            </Button>
          </Stack>
        </form>
      </div>
    </section>
  );
}
