import "./instrument.js";
import * as Sentry from "@sentry/react";
import ReactDOM from "react-dom/client";
import { io } from "socket.io-client";

import init from "./init.jsx";

const app = async () => {
  const root = ReactDOM.createRoot(document.querySelector("#chat"), {
    onUncaughtError: Sentry.reactErrorHandler(),
    onCaughtError: Sentry.reactErrorHandler(),
    onRecoverableError: Sentry.reactErrorHandler(),
  });
  const socket = io();
  root.render(await init(socket));
};

app();
