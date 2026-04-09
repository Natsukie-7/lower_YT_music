import StyledButton from "@/components/button/button.styled";
import { styled } from "solid-styled-components";

const Page = styled("main")`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
`;

const FilesWrapper = styled("div")`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1rem;

  > ${() => StyledButton.class({})} {
    height: 2rem;
  }
`;

const StyledNew = Object.assign(Page, { FilesWrapper });

export default StyledNew;
