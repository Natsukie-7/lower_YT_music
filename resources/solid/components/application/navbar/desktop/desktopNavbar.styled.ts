import LowerYTMusicBrandIcon from "@/components/icons/lowerYTMusicBrandIcon";
import { A } from "@solidjs/router";
import { Component, ComponentProps } from "solid-js";
import { Dynamic } from "solid-js/web";
import { styled } from "solid-styled-components";

const Navbar = styled("div")`
  display: flex;
  position: sticky;
  align-items: center;
  width: 100%;
  height: 4rem;
  padding: 1rem 2rem;

  background-color: var(--gray-dark);
`;

const NavLink = styled(A)`
  height: 100%;
`;

const Logo = styled(LowerYTMusicBrandIcon)`
  height: 100%;
  transform: scale(1.4);
`;

const NavGroup = styled("div")`
  flex: 1 1 100%;
  height: 100%;
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`;

const NavIcon: Component<{ svg: Component<ComponentProps<"svg">> }> = (props) => {
  const Icon = styled(props.svg)`
    height: 100%;

    &:hover {
      fill: var(--gray);
    }
  `;
  return Dynamic({ component: Icon });
};

const StyledNavbar = Object.assign(Navbar, { NavLink, NavGroup, NavIcon, Logo });

export default StyledNavbar;
