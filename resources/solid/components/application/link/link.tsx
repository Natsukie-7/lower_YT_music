import { Component, ComponentProps } from "solid-js";
import _Link from "./link.styled";

type LinkProps = ComponentProps<typeof _Link>;

const Link: Component<LinkProps> = (props) => {
  return <_Link {...props} />;
};

export default Link;
