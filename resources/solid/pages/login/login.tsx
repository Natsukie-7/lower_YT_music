import { type Component } from "solid-js";
import { LoginContextProvider, useLoginContext } from "./login.context";
import Input from "../../components/inputs";
import createSignalAdapter from "../../tools/createSignalAdapter";
import StyledLogin from "./login.styled";
import Button, { ClickButtonEvent } from "@/components/button/button";
import { useNavigate } from "@solidjs/router";
import createLoginMutation from "./login.service";
import Link from "@/components/application/link/link";

const LoginForm: Component = () => {
  const navigate = useNavigate();

  const [form, setForm] = useLoginContext();
  const loginMutation = createLoginMutation();

  const syncFormInputs = (key: keyof typeof form) =>
    createSignalAdapter<string>(
      () => form[key] ?? "",
      (value) => setForm(key, value ?? null)
    );

  const handleSubmit: ClickButtonEvent = async () => {
    if (!form.email || !form.password) return;

    await loginMutation.mutateAsync({
      email: form.email,
      password: form.password,
    });

    navigate("/");
  };

  return (
    <StyledLogin>
      <StyledLogin.Card>
        <StyledLogin.Title>Entrar na sua conta</StyledLogin.Title>

        <StyledLogin.Form>
          <Input.Email label="Email" signal={syncFormInputs("email")} />
          <Input.Password label="Senha" signal={syncFormInputs("password")} />
        </StyledLogin.Form>

        <StyledLogin.Actions>
          <Button variant="primary" onClick={handleSubmit}>
            Entrar
          </Button>

          <StyledLogin.Footer>
            <Link href="/register">Não tem uma conta? Criar conta</Link>
          </StyledLogin.Footer>
        </StyledLogin.Actions>
      </StyledLogin.Card>
    </StyledLogin>
  );
};

const Login: Component = () => {
  return (
    <LoginContextProvider>
      <LoginForm />
    </LoginContextProvider>
  );
};

export default Login;
