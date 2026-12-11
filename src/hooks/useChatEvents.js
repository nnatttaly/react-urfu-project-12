import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

export default function useChatEvents(socket, token) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!token) return;

    const refreshMessages = () => {
      queryClient.invalidateQueries({ queryKey: ["messages", token] });
    };

    const refreshChannels = () => {
      queryClient.invalidateQueries({ queryKey: ["channels", token] });
    };

    const refreshChat = () => {
      refreshMessages();
      refreshChannels();
    };

    socket.on("newMessage", refreshMessages);
    socket.on("newChannel", refreshChannels);
    socket.on("renameChannel", refreshChannels);
    socket.on("removeChannel", refreshChat);
    socket.on("connect", refreshChat);

    return () => {
      socket.off("newMessage", refreshMessages);
      socket.off("newChannel", refreshChannels);
      socket.off("renameChannel", refreshChannels);
      socket.off("removeChannel", refreshChat);
      socket.off("connect", refreshChat);
    };
  }, [socket, token, queryClient]);
}
