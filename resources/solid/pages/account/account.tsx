import { useApplication } from "@/components/application/application.context";
import { Component } from "solid-js";
import StyledAccount from "./account.styled";

const Account: Component = () => {
  const [app] = useApplication();

  return (
    <StyledAccount>
      <StyledAccount.Card>
        <StyledAccount.Avatar>{app.user.name.charAt(0).toUpperCase()}</StyledAccount.Avatar>

        <StyledAccount.Info>
          <StyledAccount.Name>{app.user.name}</StyledAccount.Name>
          <StyledAccount.Email>{app.user.email}</StyledAccount.Email>
        </StyledAccount.Info>
      </StyledAccount.Card>
    </StyledAccount>
  );
};

export default Account;
