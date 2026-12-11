import ChannelDropdownMenu from "./ChannelDropdownMenu.jsx";
import { useTranslation } from "react-i18next";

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
          aria-label={t("channels.add")}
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
              aria-pressed={channel.id === currentChannelId}
              onClick={() => onSelectChannel(channel.id)}
            >
              {t("channels.name", { name: channel.name })}
            </button>
            {channel.removable && (
              <ChannelDropdownMenu
                channelName={channel.name}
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
