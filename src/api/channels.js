import request from "./request.js";
import cleanText from "../profanity.js";

export function getChannels({ token }) {
  return request("GET", "/channels", { token });
}

export function createChannel({ token, name }) {
  return request("POST", "/channels", {
    token,
    body: { name: cleanText(name) },
  });
}

export function renameChannel({ token, channelId, name }) {
  return request("PATCH", `/channels/${channelId}`, {
    token,
    body: { name: cleanText(name) },
  });
}

export function deleteChannel({ token, channelId }) {
  return request("DELETE", `/channels/${channelId}`, { token });
}
