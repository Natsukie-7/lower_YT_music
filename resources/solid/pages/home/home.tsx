import { Component, For, Show } from "solid-js";
import StyledHome from "./home.styled";
import createHomeService from "./home.service";
import { A } from "@solidjs/router";
import { encodeDoubleB64Id } from "@/tools/double64encode";

const Home: Component = () => {
  const filesQuery = createHomeService();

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

        <Show
          when={filesQuery.data && filesQuery.data.length > 0}
          fallback={
            <StyledHome.Placeholder>Ainda não há músicas cadastradas.</StyledHome.Placeholder>
          }
        >
          <ul>
            <For each={filesQuery.data}>
              {(file) => {
                return (
                  <li
                    style={{
                      padding: "1rem",
                      background: "#fff",
                      "border-radius": "8px",
                      "margin-bottom": "0.5rem",
                    }}
                  >
                    <strong>{file.title}</strong>
                    <p>{file.description}</p>
                    <p>Enviado por: {file.user.name}</p>

                    <A href={`/${encodeDoubleB64Id(file.id)}`}>Abrir arquivo</A>
                  </li>
                );
              }}
            </For>
          </ul>
        </Show>
      </StyledHome.Section>
    </StyledHome>
  );
};

export default Home;
