import { Component, ComponentProps, type JSX, Show, splitProps } from "solid-js";
import StyledButton from "./button.styled";
import { createStore } from "solid-js/store";

export namespace ButtonInterface {
  export type ClickParams = Record<"finish", () => void>;
  export type Variant = "primary" | "success" | "danger" | "danger-rounded" | "none";

  export interface Props extends Omit<ComponentProps<"button">, "onClick"> {
    variant?: Variant;
    onClick?: (params: ClickParams) => void | Promise<void>;
  }
}

export type ClickButtonEvent = ButtonInterface.Props["onClick"];

const Button: Component<ButtonInterface.Props> = (props) => {
  const [localProps, buttonProps] = splitProps(props, ["onClick", "children"]);

  const [state, set] = createStore({
    isLoading: false,
  });

  const localState = {
    get isLoading() {
      return !!state.isLoading;
    },
    get title() {
      if (buttonProps.title) {
        return buttonProps.title;
      }

      if (typeof localProps.children != "string") {
        return;
      }

      return localProps.children;
    },
  };

  const onClick: JSX.EventHandlerUnion<
    HTMLButtonElement,
    MouseEvent,
    JSX.EventHandler<HTMLButtonElement, MouseEvent>
  > = async (e) => {
    if (typeof localProps.onClick != "function") {
      return;
    }

    if (localState.isLoading) {
      return;
    }

    set("isLoading", true);

    const finish = () => {
      if (!localState.isLoading) {
        return;
      }

      set("isLoading", false);
    };

    try {
      await localProps.onClick({ finish });
    } finally {
      finish();
    }
  };

  return (
    <StyledButton
      {...buttonProps}
      data-variant={props.variant}
      disabled={localState.isLoading}
      title={localState.title}
      onClick={onClick}
    >
      {localProps.children}

      <Show when={localState.isLoading}>...</Show>
    </StyledButton>
  );
};

export default Button;
