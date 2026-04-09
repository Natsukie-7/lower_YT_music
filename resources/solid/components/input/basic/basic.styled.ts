import { styled } from "solid-styled-components";

const Wrapper = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  width: 100%;
`;

const Label = styled("label")`
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--gray-dark);
`;

const Input = styled("input")`
  width: 100%;

  padding: 0.625rem 0.75rem;

  font-size: 0.95rem;

  border-radius: 0.375rem;
  border: 1px solid var(--gray-light);

  background: var(--white);
  color: var(--gray-dark);

  transition:
    border-color 0.15s,
    box-shadow 0.15s;

  &:focus {
    outline: none;
    border-color: var(--blue);
    box-shadow: 0 0 0 0.125rem var(--blue-light);
  }

  &::placeholder {
    color: var(--gray-neutral);
  }

  &:disabled {
    background: var(--gray-light);
    cursor: not-allowed;
  }
`;

const StyledBasicInput = Object.assign(Input, {
  Wrapper,
  Label,
});

export default StyledBasicInput;
