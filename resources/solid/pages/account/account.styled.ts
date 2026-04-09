import { styled } from "solid-styled-components";

const Page = styled("main")`
  height: 100%;

  display: flex;
  justify-content: center;
  align-items: flex-start;

  padding: 2rem 1rem;

  background: var(--gray-light);
`;

const Card = styled("section")`
  width: 100%;
  max-width: 26rem;

  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 2rem 1.5rem;
  gap: 1.25rem;

  background: var(--white);
  border-radius: 0.75rem;

  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.08);
`;

const Avatar = styled("div")`
  width: 4rem;
  height: 4rem;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 1.5rem;
  font-weight: 600;

  border-radius: 50%;

  color: var(--white);
  background: var(--blue);
`;

const Info = styled("div")`
  text-align: center;

  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const Name = styled("h2")`
  font-size: 1.25rem;
  color: var(--gray-dark);
`;

const Email = styled("p")`
  font-size: 0.9rem;
  color: var(--gray);
`;

const Actions = styled("div")`
  width: 100%;
  margin-top: 0.5rem;
`;

const Button = styled("button")`
  width: 100%;

  padding: 0.6rem 0.8rem;

  border: none;
  border-radius: 0.4rem;

  background: var(--blue);
  color: var(--white);

  font-size: 0.9rem;
  font-weight: 500;

  cursor: pointer;

  transition: background 0.15s;

  &:hover {
    background: var(--blue-dark);
  }
`;

const StyledAccount = Object.assign(Page, {
  Card,
  Avatar,
  Info,
  Name,
  Email,
  Actions,
  Button,
});

export default StyledAccount;
