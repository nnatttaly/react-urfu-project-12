import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getMessages, postMessage } from "../api/messages.js";
import { getChannels, createChannel } from "../api/channels.js";
import { useAuthStore } from "../store/authStore.js";
import { useChatStore } from "../store/chatStore.js";
import ChannelsSidebar from "../components/ChannelsSidebar.jsx";
import ChatContent from "../components/ChatContent.jsx";
import AddChannelModal from "../components/AddChannelModal.jsx";
import useChatEvents from "../hooks/useChatEvents.js";
import routes from "../routes.js";

export default function MainPage({ socket }) {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const username = useAuthStore((state) => state.username);
  const currentChannelId = useChatStore((state) => state.currentChannelId);
  const setCurrentChannelId = useChatStore(
    (state) => state.setCurrentChannelId,
  );
  const openedModalId = useChatStore((state) => state.openedModalId);
  const setOpenedModalId = useChatStore((state) => state.setOpenedModalId);

  useChatEvents(socket, token);

  const {
    data: messages = [],
    isPending: isMessagesPending,
    error: messagesError,
  } = useQuery({
    queryKey: ["messages", token],
    queryFn: () => getMessages({ token }),
    enabled: Boolean(token),
  });

  const {
    data: channels = [],
    isPending: isChannelsPending,
    error: channelsError,
  } = useQuery({
    queryKey: ["channels", token],
    queryFn: () => getChannels({ token }),
    enabled: Boolean(token),
  });

  const currentChannel =
    channels.find((channel) => channel.id === currentChannelId) ??
    channels.find((channel) => channel.name === "general") ??
    channels[0];
  const channelMessages = messages.filter(
    (message) => message.channelId === currentChannel?.id,
  );

  async function handleCreateChannel(name) {
    const newChannel = await createChannel({ token, name });
    queryClient.setQueryData(["channels", token], (cachedChannels = []) =>
      cachedChannels.some((channel) => channel.id === newChannel.id)
        ? cachedChannels
        : [...cachedChannels, newChannel],
    );
    setCurrentChannelId(newChannel.id);
    handleCloseModal();
  }

  function handleOpenModal() {
    setOpenedModalId("addChannel");
  }

  function handleCloseModal() {
    setOpenedModalId(null);
  }

  useEffect(() => {
    if (currentChannel && currentChannel.id !== currentChannelId) {
      setCurrentChannelId(currentChannel.id);
    }
  }, [currentChannel, currentChannelId, setCurrentChannelId]);

  if (!token) {
    return <Navigate to={routes.login} replace />;
  }

  if (channelsError || messagesError) {
    return <p role="alert">Не удалось загрузить чат</p>;
  }

  if (isChannelsPending || isMessagesPending) {
    return <p role="status">Загрузка чата…</p>;
  }

  return (
    <div className="chat">
      {openedModalId === "addChannel" && (
        <AddChannelModal
          channels={channels}
          onCreateChannel={handleCreateChannel}
          onClose={handleCloseModal}
        />
      )}
      <ChannelsSidebar
        channels={channels}
        currentChannelId={currentChannel?.id}
        onSelectChannel={setCurrentChannelId}
        onAddChannel={handleOpenModal}
      />
      <ChatContent
        channel={currentChannel}
        messages={channelMessages}
        onSendMessage={(body) =>
          postMessage({ token, body, channelId: currentChannel?.id, username })
        }
      />
    </div>
  );
}
