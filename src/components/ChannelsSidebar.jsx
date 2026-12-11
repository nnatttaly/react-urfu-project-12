export default function ChannelsSidebar({
  channels,
  currentChannelId,
  onSelectChannel,
  onAddChannel,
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
          <li key={channel.id}>
            <button
              type="button"
              aria-pressed={channel.id === currentChannelId}
              onClick={() => onSelectChannel(channel.id)}
            >
              # {channel.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
