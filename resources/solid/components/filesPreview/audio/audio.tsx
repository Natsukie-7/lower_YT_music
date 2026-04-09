import { Component, ComponentProps } from "solid-js";
import StyledAudio from "./audio.styled";

interface AudioProps extends ComponentProps<"audio"> {}

const Audio: Component<AudioProps> = (props) => {
  return <StyledAudio {...props} controls={props.controls ?? true} />;
};

export default Audio;
