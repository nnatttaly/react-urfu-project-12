import ChannelDropdownMenu from "./ChannelDropdownMenu.jsx";

export default function ChannelsSidebar({
  channels,
  currentChannelId,
  onSelectChannel,
  onAddChannel,
  onRenameChannel,
  onDeleteChannel,
}) {
  return (
    <aside className="chat-sidebar" aria-label="Каналы">
      <div className="channels-heading">
        <h2>Каналы</h2>
        <button
          type="button"
          className="add-channel-button"
          aria-label="Добавить канал"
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
              # {channel.name}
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
