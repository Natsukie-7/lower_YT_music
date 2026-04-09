import { onCleanup, Show, VoidComponent } from "solid-js";
import { useApplication } from "../../application.context";
import { Portal } from "solid-js/web";
import StyledFloatingActions from "../../floatingActions/floatingActions.styled";
import StyledMobileNavbar from "./mobileNavbar.styled";
import { useNavbar } from "../navbar.context";
import Button, { ClickButtonEvent } from "@/components/button/button";
import { createEffectOn } from "@/tools/createEffectOn";
import { useLocation } from "@solidjs/router";

interface MobileNavbarProps {}

const MobileNavbar: VoidComponent<MobileNavbarProps> = (props) => {
  const [app] = useApplication();
  const [state, { toggle }] = useNavbar();

  const handleClick: ClickButtonEvent = () => {
    toggle();
  };

  return (
    <>
      <Portal mount={app.floatingActionsRef}>
        <Button variant="none" onClick={handleClick}>
          <StyledFloatingActions.Item>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="3" y="4" width="6" height="16" rx="2"></rect>
              <path d="M10 12h10"></path>
              <path d="M16 8l4 4-4 4"></path>
            </svg>
          </StyledFloatingActions.Item>
        </Button>
      </Portal>

      <Show when={state.isExpanded}>
        <Portal>
          <StyledMobileNavbar ref={handleOutsideClick}>
            <StyledMobileNavbar.Item href="/" end>
              Home
            </StyledMobileNavbar.Item>
            <StyledMobileNavbar.Item href="/account">Minha conta</StyledMobileNavbar.Item>
            <StyledMobileNavbar.Item href="/logout">Sair</StyledMobileNavbar.Item>
          </StyledMobileNavbar>
        </Portal>
      </Show>
    </>
  );
};

export default MobileNavbar;

function handleOutsideClick(ref: HTMLDivElement) {
  const location = useLocation();
  const [, { toggle }] = useNavbar();

  const abortController = new AbortController();

  document.addEventListener(
    "pointerdown",
    (event: PointerEvent) => {
      const target = event.target as Node;

      if (ref.contains(target)) {
        return;
      }

      toggle(false);
    },
    {
      signal: abortController.signal,
    }
  );

  createEffectOn(
    () => location.pathname,
    (pathName) => {
      toggle(false);
    },
    { defer: true }
  );

  onCleanup(() => {
    abortController.abort();
  });
}
