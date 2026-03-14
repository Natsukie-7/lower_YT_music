import { A } from "@solidjs/router";
import { styled } from "solid-styled-components";

const Instance = styled(A)`
  color: var(--blue);
  text-decoration: none;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
`;

const StyledLink = Object.assign(Instance, {});

export default StyledLink;
