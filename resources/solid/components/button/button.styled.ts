import { styled } from "solid-styled-components";

const Button = styled("button")`
  --background: var(--gray-light);
  --background-hover: var(--gray-neutral);
  --color: var(--gray-dark);

  all: unset;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 0.6rem 1rem;
  border-radius: 0.4rem;

  font-size: 0.9rem;
  font-weight: 500;

  cursor: pointer;
  transition:
    background 0.15s,
    color 0.15s,
    opacity 0.15s;

  background: var(--background);
  color: var(--color);

  &:hover {
    background: var(--background-hover);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &[data-variant="none"] {
    --background: unset;
    --background-hover: unset;
    --color: unset;
    padding: unset;
  }

  &[data-variant="primary"] {
    --background: var(--blue);
    --background-hover: var(--blue-dark);
    --color: var(--white);
  }

  &[data-variant="success"] {
    --background: var(--green);
    --background-hover: var(--green-dark);
  }

  &[data-variant="danger"] {
    --background: var(--red);
    --background-hover: var(--red-dark);
    --color: var(--white);
  }

  &[data-variant="danger-rounded"] {
    --background: var(--red);
    --background-hover: var(--red-dark);
    --color: var(--white);

    border-radius: 50%;
  }
`;

const StyledButton = Object.assign(Button, {});

export default StyledButton;
