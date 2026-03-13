import { Accessor, Component, onCleanup } from "solid-js";
import StyledNavbar from "./desktopNavbar.styled";
import NounLogoutIcon from "@/components/icons/nounLogoutIcon";
import tippy, { Props as TippyProps } from "tippy.js";
import { createEffectOn } from "@/tools/createEffectOn";

interface DesktopNavbarProps {}

const DesktopNavbar: Component<DesktopNavbarProps> = (props) => {
  return (
    <StyledNavbar>
      <StyledNavbar.NavLink href="/">
        <StyledNavbar.Logo />
      </StyledNavbar.NavLink>

      <StyledNavbar.NavGroup>
        <StyledNavbar.NavLink href="/logout">
          <StyledNavbar.NavIcon svg={NounLogoutIcon} ref={useTippy("Sair", LogoutTippyOptions)} />
        </StyledNavbar.NavLink>
      </StyledNavbar.NavGroup>
    </StyledNavbar>
  );
};

export default DesktopNavbar;

const LogoutTippyOptions: TippyParams = {
  offset: [4, 10],
  popperOptions: {
    modifiers: [
      {
        name: "arrow",
        options: {
          padding: 12,
        },
      },
    ],
  },
};

type TippyParams = Partial<Omit<TippyProps, "content">>;
const useTippy =
  (content: string | Accessor<string>, params?: TippyParams | Accessor<TippyParams>) =>
  (ref: HTMLElement | SVGElement) => {
    const _content = typeof content == "function" ? content : () => content;
    const _params = typeof params == "function" ? params : () => params || {};

    const tippyInstance = tippy(ref, {
      content: _content(),
      delay: [0, 0],
      placement: "bottom",
      ..._params(),
    });

    createEffectOn(_content, (val) => {
      tippyInstance.setContent(val);
    });

    createEffectOn(_params, (tippyParams) => {
      tippyInstance.setProps(tippyParams);
    });

    onCleanup(() => {
      tippyInstance.destroy();
    });
  };
