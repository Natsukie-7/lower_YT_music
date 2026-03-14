import { styled } from "solid-styled-components";

const Page = styled("main")`
  flex: 1;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 2rem 1rem;

  background: var(--gray-light);
`;

const Card = styled("section")`
  width: 100%;
  max-width: 26rem;

  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  padding: 2rem 1.75rem;

  border-radius: 0.75rem;

  background: var(--white);

  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.08);
`;

const Title = styled("h1")`
  font-size: 1.35rem;
  text-align: center;

  color: var(--gray-dark);
`;

const Form = styled("form")`
  display: flex;
  flex-direction: column;

  gap: 0.85rem;
`;

const Actions = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const Footer = styled("div")`
  text-align: center;
  font-size: 0.85rem;

  color: var(--gray);
`;

const StyledLogin = Object.assign(Page, {
  Card,
  Title,
  Form,
  Actions,
  Footer,
});

export default StyledLogin;
