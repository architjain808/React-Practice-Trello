import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/store";
import { toggleTheme } from "../store/themeSlice";

const TopBar = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { mode } = useSelector((state: RootState) => state.theme);
  const dispatch = useDispatch();

  return (
    <header className="topbar">
      <div>
        <strong>Welcome, {user?.name}</strong>
      </div>
      <div>
        <button onClick={() => dispatch(toggleTheme())}>
          Switch to {mode === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>
    </header>
  );
};

export default TopBar;
