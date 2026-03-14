import { Component } from "solid-js";
import StyledHome from "./home.styled";

const Home: Component = () => {
  return (
    <StyledHome>
      <StyledHome.Hero>
        <StyledHome.Title>Music Hub</StyledHome.Title>

        <StyledHome.Description>
          Um lugar simples para organizar e explorar suas músicas favoritas.
        </StyledHome.Description>
      </StyledHome.Hero>

      <StyledHome.Section>
        <StyledHome.SectionTitle>Músicas recentes</StyledHome.SectionTitle>

        <StyledHome.Placeholder>Ainda não há músicas cadastradas.</StyledHome.Placeholder>
      </StyledHome.Section>
    </StyledHome>
  );
};

export default Home;
