import { Menu } from "@mantine/core";

export default function ChannelDropdownMenu({
  channelName,
  onRenameChannel,
  onDeleteChannel,
}) {
  return (
    <Menu position="bottom-end">
      <Menu.Target>
        <button
          type="button"
          className="channel-menu-toggle"
          aria-label={`Действия канала ${channelName}`}
        >
          <span className="channel-chevron" aria-hidden="true" />
        </button>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item className="channel-menu-item" onClick={onDeleteChannel}>
          Удалить
        </Menu.Item>
        <Menu.Item className="channel-menu-item" onClick={onRenameChannel}>
          Переименовать
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
