import { useQueryClient } from "@tanstack/react-query";
import * as channelsApi from "../api/channels.js";
import { useChatStore } from "../store/chatStore.js";
import useAppNotifications from "./useAppNotifications.js";

export default function useChannelActions(token) {
  const { showNotification } = useAppNotifications();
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
    showNotification("notifications.channelCreated", { color: "green" });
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
    showNotification("notifications.channelRenamed", { color: "green" });
  }

  async function deleteChannel(channelId) {
    await channelsApi.deleteChannel({ token, channelId });
    queryClient.setQueryData(channelsQueryKey, (channels = []) =>
      channels.filter((channel) => channel.id !== channelId),
    );
    queryClient.setQueryData(["messages", token], (messages = []) =>
      messages.filter((message) => message.channelId !== channelId),
    );
    showNotification("notifications.channelDeleted", { color: "green" });
  }

  return { createChannel, renameChannel, deleteChannel };
}
