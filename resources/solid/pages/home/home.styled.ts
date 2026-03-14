import { styled } from "solid-styled-components";

const Page = styled("main")`
  flex: 1;

  display: flex;
  flex-direction: column;

  gap: 2rem;

  padding: 2rem;

  background: var(--gray-light);
`;

const Hero = styled("section")`
  display: flex;
  flex-direction: column;

  gap: 1rem;

  padding: 2rem;

  border-radius: 0.75rem;

  background: var(--white);

  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.06);
`;

const Title = styled("h1")`
  font-size: 1.75rem;
  color: var(--gray-dark);
`;

const Description = styled("p")`
  font-size: 0.95rem;
  color: var(--gray);
`;

const Section = styled("section")`
  display: flex;
  flex-direction: column;

  gap: 1rem;
`;

const SectionTitle = styled("h2")`
  font-size: 1.2rem;
  color: var(--gray-dark);
`;

const Placeholder = styled("div")`
  padding: 2rem;

  border-radius: 0.5rem;

  background: var(--white);
  color: var(--gray);

  text-align: center;

  border: 1px dashed var(--gray-light);
`;

const StyledHome = Object.assign(Page, {
  Hero,
  Title,
  Description,
  Section,
  SectionTitle,
  Placeholder,
});

export default StyledHome;
