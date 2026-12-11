import MessageForm from "./MessageForm.jsx";
import { useTranslation } from "react-i18next";

export default function ChatContent({ channel, messages, onSendMessage }) {
  const { t } = useTranslation();
  return (
    <section className="chat-content" aria-label={t("chat.label")}>
      <header className="chat-heading">
        <h1>
          {channel ? t("channels.name", { name: channel.name }) : t("chat.noChannels")}
        </h1>
        <p>{t("chat.messagesCount", { count: messages.length })}</p>
      </header>
      <div className="chat-messages">
        {messages.map((message) => (
          <p key={message.id}>
            <b>{message.username}</b>: {message.body}
          </p>
        ))}
      </div>
      <MessageForm onSendMessage={onSendMessage} disabled={!channel} />
    </section>
  );
}
