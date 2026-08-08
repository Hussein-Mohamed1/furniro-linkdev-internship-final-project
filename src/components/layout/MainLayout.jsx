import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import SettingsPanel from "../common/settings/SettingsPanel";

export default function MainLayout() {
  return (
    <div>
      <NavBar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <SettingsPanel />
    </div>
  );
}
