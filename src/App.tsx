import { Outlet } from "react-router";
import Login from "./pages/login/Login";
import { useAppSelector } from "./hooks";

const App = () => {
  const isLoggedIn = useAppSelector((state) => state.app.isLoggedIn);

  // Default loading page which is login
  if (!isLoggedIn) return <Login />;

  // If logged in, show the main application
  return (
    <div className="w-screen h-screen bg-bkg/90 overflow-hidden no-scrollbar">
      <div>TitleBar</div>
      <div>SideBar</div>
      <Outlet />
    </div>
  );
};

export default App;
