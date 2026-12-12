import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import * as channelsApi from "../api/channels.js";
import { useChatStore } from "../store/chatStore.js";
import { showNotification } from "../notifications.js";

export default function useChannelActions(token) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const setCurrentChannelId = useChatStore((state) => state.setCurrentChannelId);
  const channelsQueryKey = ["channels", token];

  async function createChannel(name) {
    const newChannel = await channelsApi.createChannel({ token, name });
    queryClient.setQueryData(channelsQueryKey, (channels = []) =>
      channels.some((channel) => channel.id === newChannel.id)
        ? channels
        : [...channels, newChannel],
    );
    setCurrentChannelId(newChannel.id);
    showNotification(t, "notifications.channelCreated", { color: "green" });
  }

  async function renameChannel(channelId, name) {
    const updatedChannel = await channelsApi.renameChannel({
      token,
      channelId,
      name,
    });
    queryClient.setQueryData(channelsQueryKey, (channels = []) =>
      channels.map((channel) =>
        channel.id === updatedChannel.id ? updatedChannel : channel,
      ),
    );
    showNotification(t, "notifications.channelRenamed", { color: "green" });
  }

  async function deleteChannel(channelId) {
    await channelsApi.deleteChannel({ token, channelId });
    queryClient.setQueryData(channelsQueryKey, (channels = []) =>
      channels.filter((channel) => channel.id !== channelId),
    );
    queryClient.setQueryData(["messages", token], (messages = []) =>
      messages.filter((message) => message.channelId !== channelId),
    );
    showNotification(t, "notifications.channelDeleted", { color: "green" });
  }

  return { createChannel, renameChannel, deleteChannel };
}
