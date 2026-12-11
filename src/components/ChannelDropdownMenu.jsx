import { Menu } from "@mantine/core";
import { useTranslation } from "react-i18next";

export default function ChannelDropdownMenu({
  channelName,
  onRenameChannel,
  onDeleteChannel,
}) {
  const { t } = useTranslation();
  return (
    <Menu position="bottom-end">
      <Menu.Target>
        <button
          type="button"
          className="channel-menu-toggle"
          aria-label={t("channels.actions", { name: channelName })}
        >
          <span className="channel-chevron" aria-hidden="true" />
        </button>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item className="channel-menu-item" onClick={onDeleteChannel}>
          {t("common.delete")}
        </Menu.Item>
        <Menu.Item className="channel-menu-item" onClick={onRenameChannel}>
          {t("channels.rename")}
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
