import { styled } from "solid-styled-components";

const FloatingActions = styled("div")`
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  right: 1rem;
  bottom: 1rem;
`;

const Item = styled("div")`
  border-radius: 50%;
  width: 3rem;
  height: 3rem;
  background-color: var(--gray);
  color: white;
  align-content: center;
  text-align: center;
  font-size: 1.5rem;

  &:hover {
    filter: brightness(0.5);
  }
`;

const StyledFloatingActions = Object.assign(FloatingActions, { Item });

export default StyledFloatingActions;
