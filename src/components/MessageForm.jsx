import { useState } from "react";
import { useTranslation } from "react-i18next";
import useAppNotifications from "../hooks/useAppNotifications.js";

export default function MessageForm({ onSendMessage, disabled }) {
  const { t } = useTranslation();
  const { showErrorNotification } = useAppNotifications();
  const [messageText, setMessageText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const text = messageText.trim();
    if (!text || isSubmitting || disabled) return;

    setIsSubmitting(true);
    setError("");

    try {
      await onSendMessage(text);
      setMessageText("");
    } catch (error) {
      showErrorNotification(error, "chat.errors.send");
      setError(t("chat.errors.send"));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="message-form"
      onSubmit={handleSubmit}
      aria-busy={isSubmitting}
    >
      <div className="message-input">
        <input
          aria-label={t("chat.newMessage")}
          placeholder={t("chat.messagePlaceholder")}
          value={messageText}
          onChange={(event) => setMessageText(event.target.value)}
          readOnly={isSubmitting}
          disabled={disabled}
        />
        <button
          type="submit"
          aria-label={t("chat.sendMessage")}
          disabled={disabled || isSubmitting || !messageText.trim()}
        >
          <span className="send-arrow" aria-hidden="true" />
        </button>
      </div>
      {error && (
        <p className="message-error" role="alert">{error}</p>
      )}
    </form>
  );
}
