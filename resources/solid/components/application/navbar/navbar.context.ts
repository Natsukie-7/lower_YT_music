import createContext from "@/tools/context";
import { createStore } from "solid-js/store";

const factory = () => {
  const [state, set] = createStore({
    isExpanded: false,
  });

  const Api = {
    set,
    toggle(value?: boolean) {
      set("isExpanded", (prev) => (typeof value == "boolean" ? value : !prev));
    },
  };

  return [state, Api] as const;
};

export const [NavbarContextProvider, useNavbar] = createContext(factory);
