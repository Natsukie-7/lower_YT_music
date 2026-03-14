import { Component, Show } from "solid-js";
import StyledFloatingActions from "./floatingActions.styled";
import { A, useLocation } from "@solidjs/router";
import { useApplication } from "../application.context";

interface FloatingActionsProps {}

const FloatingActions: Component<FloatingActionsProps> = (props) => {
  const location = useLocation();
  const [, { registerComponent }] = useApplication();

  return (
    <StyledFloatingActions ref={registerComponent("actions")}>
      <Show when={location.pathname !== "/new"}>
        <A href="/new">
          <StyledFloatingActions.Item>+</StyledFloatingActions.Item>
        </A>
      </Show>
    </StyledFloatingActions>
  );
};

export default FloatingActions;
