import { type Component } from "solid-js";
import BasicInput, { type BasicInputProps } from "../basic/basic";
import StyledBasicInput from "../basic/basic.styled";

interface TextProps extends BasicInputProps {}

const Text: Component<TextProps> = (props) => {
  return (
    <StyledBasicInput.Wrapper>
      <BasicInput {...props} />
    </StyledBasicInput.Wrapper>
  );
};

export default Text;
