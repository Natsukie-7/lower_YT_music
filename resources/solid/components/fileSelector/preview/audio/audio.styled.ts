import { styled } from "solid-styled-components";
import StyledPreview from "../preview.styled";
import StyledButton from "@/components/button/button.styled";
import Button from "@/components/button/button";

const Wrapper = styled(StyledPreview.BaseFilePreview)`
  display: flex;
  gap: 8px;
`;

const RemoveFileButton = styled(Button)`
  &.${StyledButton.class({})} {
    min-width: 1.5rem;
  }
`;

const StyledAudioFilePreview = Object.assign(Wrapper, { RemoveFileButton });

export default StyledAudioFilePreview;
