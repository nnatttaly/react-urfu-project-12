import ChannelDropdownMenu from "./ChannelDropdownMenu.jsx";
import { useTranslation } from "react-i18next";
import cleanText from "../profanity.js";

export default function ChannelsSidebar({
  channels,
  currentChannelId,
  onSelectChannel,
  onAddChannel,
  onRenameChannel,
  onDeleteChannel,
}) {
  const { t } = useTranslation();
  return (
    <aside className="chat-sidebar" aria-label={t("channels.title")}>
      <div className="channels-heading">
        <h2>{t("channels.title")}</h2>
        <button
          type="button"
          className="add-channel-button"
          title={t("channels.add")}
          onClick={onAddChannel}
        >
          +
        </button>
      </div>
      <ul>
        {channels.map((channel) => (
          <li
            key={channel.id}
            className="channel-row"
            data-selected={channel.id === currentChannelId}
          >
            <button
              type="button"
              className="channel-select"
              aria-label={t("channels.name", { name: cleanText(channel.name) })}
              aria-pressed={channel.id === currentChannelId}
              onClick={() => onSelectChannel(channel.id)}
            >
              {cleanText(channel.name)}
            </button>
            {channel.removable && (
              <ChannelDropdownMenu
                onRenameChannel={() => onRenameChannel(channel.id)}
                onDeleteChannel={() => onDeleteChannel(channel.id)}
              />
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}
