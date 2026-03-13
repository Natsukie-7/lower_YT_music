import { useApplication } from "@/components/application/application.context";
import { Component } from "solid-js";
import StyledAccount from "./account.styled";

interface AccountProps {}

const Account: Component<AccountProps> = (props) => {
  const [app] = useApplication();

  return (
    <StyledAccount>
      <h1>Nome: {app.user.name}</h1>
      <h1>Email: {app.user.email}</h1>
    </StyledAccount>
  );
};

export default Account;
