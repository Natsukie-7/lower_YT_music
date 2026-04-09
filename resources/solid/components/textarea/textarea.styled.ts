import { styled } from "solid-styled-components";

const Wrapper = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  width: 100%;
`;

const Textarea = styled("textarea")<{ autoresize: boolean }>`
  width: 100%;
  resize: ${(props) => (props.autoresize ? "none" : "vertical")};
  overflow: hidden;

  padding: 0.625rem 0.75rem;

  font-size: 0.95rem;

  border-radius: 0.375rem;
  border: 1px solid var(--gray-light);

  background: var(--white);
  color: var(--gray-dark);
  min-height: 100px;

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

const Label = styled("label")`
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--gray-dark);
`;

const StyledTextarea = Object.assign(Textarea, { Wrapper, Label });

export default StyledTextarea;
