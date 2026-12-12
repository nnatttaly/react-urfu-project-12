import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from "./pages/MainPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import Layout from "./components/Layout.jsx";
import routes from "./routes.js";
import "./styles.css";

function App({ socket }) {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout socket={socket} />}>
          <Route path={routes.home} element={<MainPage socket={socket} />} />
          <Route path={routes.login} element={<LoginPage />} />
          <Route path={routes.signup} element={<SignupPage />} />
          <Route path={routes.notFound} element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
