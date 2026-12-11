import { useQueryClient } from "@tanstack/react-query";
import * as channelsApi from "../api/channels.js";
import { useChatStore } from "../store/chatStore.js";

export default function useChannelActions(token) {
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
  }

  async function deleteChannel(channelId) {
    await channelsApi.deleteChannel({ token, channelId });
    queryClient.setQueryData(channelsQueryKey, (channels = []) =>
      channels.filter((channel) => channel.id !== channelId),
    );
    queryClient.setQueryData(["messages", token], (messages = []) =>
      messages.filter((message) => message.channelId !== channelId),
    );
  }

  return { createChannel, renameChannel, deleteChannel };
}
