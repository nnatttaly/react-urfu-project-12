import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getMessages, postMessage } from "../api/messages.js";
import { getChannels } from "../api/channels.js";
import { useAuthStore } from "../store/authStore.js";
import { useChatStore } from "../store/chatStore.js";
import ChannelsSidebar from "../components/ChannelsSidebar.jsx";
import ChatContent from "../components/ChatContent.jsx";
import ChannelModal from "../components/ChannelModal.jsx";
import useChatEvents from "../hooks/useChatEvents.js";
import useChannelActions from "../hooks/useChannelActions.js";
import routes from "../routes.js";

export default function MainPage({ socket }) {
  const { t } = useTranslation();
  const token = useAuthStore((state) => state.token);
  const username = useAuthStore((state) => state.username);
  const currentChannelId = useChatStore((state) => state.currentChannelId);
  const setCurrentChannelId = useChatStore(
    (state) => state.setCurrentChannelId,
  );
  const modalType = useChatStore((state) => state.modalType);
  const modalChannelId = useChatStore((state) => state.modalChannelId);
  const setModal = useChatStore((state) => state.setModal);

  useChatEvents(socket, token);
  const channelActions = useChannelActions(token);

  const {
    data: messages = [],
    isPending: isMessagesPending,
    isLoadingError: isMessagesLoadingError,
  } = useQuery({
    queryKey: ["messages", token],
    queryFn: () => getMessages({ token }),
    enabled: Boolean(token),
  });

  const {
    data: channels = [],
    isPending: isChannelsPending,
    isLoadingError: isChannelsLoadingError,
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
  const modalChannel = channels.find((channel) => channel.id === modalChannelId);

  async function handleSubmitChannel(name) {
    if (modalType === "create") {
      await channelActions.createChannel(name);
    } else if (modalType === "rename") {
      await channelActions.renameChannel(modalChannelId, name);
    } else if (modalType === "delete") {
      await channelActions.deleteChannel(modalChannelId);
    }
    handleCloseModal();
  }

  function handleOpenModal() {
    setModal("create");
  }

  function handleCloseModal() {
    setModal(null);
  }

  useEffect(() => {
    if (currentChannel && currentChannel.id !== currentChannelId) {
      setCurrentChannelId(currentChannel.id);
    }
  }, [currentChannel, currentChannelId, setCurrentChannelId]);

  useEffect(() => {
    if (modalType && modalType !== "create" && !modalChannel) {
      setModal(null);
    }
  }, [modalType, modalChannel, setModal]);

  if (!token) {
    return <Navigate to={routes.login} replace />;
  }

  if (isChannelsLoadingError || isMessagesLoadingError) {
    return <p role="alert">{t("chat.errors.load")}</p>;
  }

  if (isChannelsPending || isMessagesPending) {
    return <p role="status">{t("chat.loading")}</p>;
  }

  return (
    <div className="chat">
      {modalType && (
        <ChannelModal
          key={`${modalType}-${modalChannelId}`}
          type={modalType}
          channel={modalChannel}
          channels={channels}
          onSubmit={handleSubmitChannel}
          onClose={handleCloseModal}
        />
      )}
      <ChannelsSidebar
        channels={channels}
        currentChannelId={currentChannel?.id}
        onSelectChannel={setCurrentChannelId}
        onAddChannel={handleOpenModal}
        onRenameChannel={(channelId) => setModal("rename", channelId)}
        onDeleteChannel={(channelId) => setModal("delete", channelId)}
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
