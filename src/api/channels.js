import request from "./request.js";

export function getChannels({ token }) {
  return request("GET", "/channels", { token });
}

export function createChannel({ token, name }) {
  return request("POST", "/channels", {
    token,
    body: { name },
  });
}
