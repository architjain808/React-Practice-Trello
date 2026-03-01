import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

const Layout = () => {
  const { mode } = useSelector((state: RootState) => state.theme);

  return (
    <div className={`app-container ${mode}`}>
      <Sidebar />
      <main className="main-content">
        <TopBar />
        <div className="page-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
