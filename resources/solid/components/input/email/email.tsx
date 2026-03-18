import { type Component } from "solid-js";
import BasicInput, { type BasicInputProps } from "../basic/basic";
import StyledBasicInput from "../basic/basic.styled";

interface EmailProps extends BasicInputProps {}

const Email: Component<EmailProps> = (props) => {
  return (
    <StyledBasicInput.Wrapper>
      <BasicInput {...props} regex={/[^\w@.+-]/g} />
    </StyledBasicInput.Wrapper>
  );
};

export default Email;
