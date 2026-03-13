import useWindowSize from "@/tools/useWindowSize";
import { Component, createMemo } from "solid-js";
import DesktopNavbar from "./desktop/desktopNavbar";
import { Dynamic } from "solid-js/web";

interface NavbarProps {}

const Navbar: Component<NavbarProps> = (props) => {
  const windowSize = useWindowSize();

  const Navbar = createMemo(() => {
    if (!windowSize.onDesktop) {
      return () => "Mobile entrance";
    }

    return DesktopNavbar;
  });

  return <Dynamic component={Navbar()} />;
};

export default Navbar;
