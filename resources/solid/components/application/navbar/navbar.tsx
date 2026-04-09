import useWindowSize from "@/tools/useWindowSize";
import { Component, createMemo } from "solid-js";
import DesktopNavbar from "./desktop/desktopNavbar";
import { Dynamic } from "solid-js/web";
import { useApplication } from "../application.context";
import MobileNavbar from "./mobile/mobileNavbar";
import { NavbarContextProvider } from "./navbar.context";

interface NavbarProps {}

const Navbar: Component<NavbarProps> = (props) => {
  const windowSize = useWindowSize();

  const [app] = useApplication();

  const Navbar = createMemo(() => {
    if (!windowSize.onDesktop) {
      return MobileNavbar;
    }

    return DesktopNavbar;
  });

  return (
    <NavbarContextProvider>
      <Dynamic component={Navbar()} />
    </NavbarContextProvider>
  );
};

export default Navbar;
