import { styled } from "solid-styled-components";

const PreviewWrapper = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  height: 100%;
`;

const BaseFilePreview = styled("div")`
  position: relative;
  background: #1e1e1e;
  border-radius: 12px;
  padding: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
  }
`;

const StyledPreview = Object.assign(PreviewWrapper, { BaseFilePreview });

export default StyledPreview;
