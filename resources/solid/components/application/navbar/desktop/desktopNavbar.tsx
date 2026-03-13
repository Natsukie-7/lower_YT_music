import { Component } from "solid-js";
import StyledNavbar from "./desktopNavbar.styled";
import NounLogoutIcon from "@/components/icons/nounLogoutIcon";

interface DesktopNavbarProps {}

const DesktopNavbar: Component<DesktopNavbarProps> = (props) => {
  return (
    <StyledNavbar>
      <StyledNavbar.NavLink href="/">
        <StyledNavbar.Logo />
      </StyledNavbar.NavLink>

      <StyledNavbar.NavGroup>
        <StyledNavbar.NavLink href="/logout">
          <StyledNavbar.NavIcon svg={NounLogoutIcon} />
        </StyledNavbar.NavLink>
      </StyledNavbar.NavGroup>
    </StyledNavbar>
  );
};

export default DesktopNavbar;
