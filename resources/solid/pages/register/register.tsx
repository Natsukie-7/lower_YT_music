import { type Component } from "solid-js";
import { RegisterContextProvider, useRegisterContext } from "./register.context";
import Input from "../../components/inputs";
import createSignalAdapter from "../../tools/createSignalAdapter";
import StyledRegister from "./register.styled";
import Button, { ClickButtonEvent } from "@/components/button/button";
import { useNavigate } from "@solidjs/router";
import createRegisterMutation from "./register.service";
import Link from "@/components/application/link/link";

interface RegisterProps {}

const RegisterForm: Component = () => {
  const navigate = useNavigate();

  const registerMutation = createRegisterMutation();
  const [form, { setForm }] = useRegisterContext();

  const syncFormInputs = (key: keyof typeof form) =>
    createSignalAdapter<string>(
      () => form[key] ?? "",
      (value) => {
        setForm(key, value ?? null);
      }
    );

  const handleSubmit: ClickButtonEvent = async () => {
    if (!form.name || !form.email || !form.password) {
      return;
    }

    await registerMutation.mutateAsync({
      name: form.name,
      email: form.email,
      password: form.password,
    });

    navigate("/");
  };

  return (
    <StyledRegister>
      <StyledRegister.Card>
        <StyledRegister.Title>Criar conta</StyledRegister.Title>

        <StyledRegister.Form>
          <Input label="Nome" signal={syncFormInputs("name")} />
          <Input.Email label="Email" signal={syncFormInputs("email")} />
          <Input.Password label="Senha" signal={syncFormInputs("password")} />
        </StyledRegister.Form>

        <Button variant="primary" onClick={handleSubmit}>
          Criar conta
        </Button>

        <StyledRegister.Footer>
          <Link href="/login">Já tem uma conta? Faça login</Link>
        </StyledRegister.Footer>
      </StyledRegister.Card>
    </StyledRegister>
  );
};

const Register: Component<RegisterProps> = (props) => {
  return (
    <RegisterContextProvider>
      <RegisterForm />
    </RegisterContextProvider>
  );
};

export default Register;
