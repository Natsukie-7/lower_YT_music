import { Component } from "solid-js";
import StyledFloatingActions from "./floatingActions.styled";
import { A } from "@solidjs/router";
import { useApplication } from "../application.context";

interface FloatingActionsProps {}

const FloatingActions: Component<FloatingActionsProps> = (props) => {
  const [, { registerComponent }] = useApplication();

  return (
    <StyledFloatingActions ref={registerComponent("actions")}>
      <A href="/new">
        <StyledFloatingActions.Item>+</StyledFloatingActions.Item>
      </A>
    </StyledFloatingActions>
  );
};

export default FloatingActions;
