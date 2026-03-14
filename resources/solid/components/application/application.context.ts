import { createStore } from "solid-js/store";
import createContext from "../../tools/context";

interface ApplicationProps {
  user: User;
}

interface ApplicationComponents {
  actions: HTMLElement;
}

const factory = (props: ApplicationProps) => {
  const [components, setComponents] = createStore<ApplicationComponents>({
    actions: null as unknown as HTMLElement,
  });

  const state = {
    get user() {
      return props.user;
    },
    get floatingActionsRef() {
      return components.actions;
    },
  };

  const Api = {
    registerComponent(componentKey: keyof ApplicationComponents) {
      return (ref: HTMLElement) => setComponents(componentKey, ref);
    },
  };

  return [state, Api] as const;
};

export const [ApplicationContextProvider, useApplication] = createContext(factory);
