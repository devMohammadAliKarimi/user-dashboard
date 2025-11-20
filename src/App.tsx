import React from "react";
import {
  Route,
  Routes,
} from 'react-router-dom';
import { ConfigProvider, theme as antdTheme } from "antd";
import UserDetails from "./pages/UserDetails/UserDetails";
import LayoutContainer from "./components/LayoutContainer";
import UserList from "./pages/home/UserList";
import { useThemeStore } from "./store/themeStore";


const App: React.FC = () => {
  const { theme } = useThemeStore();

  const algorithm =
    theme === "dark"
      ? antdTheme.darkAlgorithm
      : antdTheme.defaultAlgorithm;

  return (
    <ConfigProvider theme={{ algorithm }}>
      <LayoutContainer>
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/user/:id" element={<UserDetails />} />
        </Routes>
      </LayoutContainer>
    </ConfigProvider>
  );
}

export default App;