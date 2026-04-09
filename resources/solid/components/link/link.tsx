import { Component, ComponentProps } from "solid-js";
import StyledLink from "./link.styled";

type LinkProps = ComponentProps<typeof StyledLink>;

const Link: Component<LinkProps> = (props) => {
  return <StyledLink {...props} />;
};

export default Link;
