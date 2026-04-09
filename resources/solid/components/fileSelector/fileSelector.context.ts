import createContext from "@/tools/context";
import { splitProps } from "solid-js";
import { createStore } from "solid-js/store";

export namespace FileSelector {
  export interface Options {
    multiple: boolean;
    accept: string;
  }

  export interface Props {
    initialFiles?: File[];
  }

  export interface State {
    files: File[];
  }
}

const factory = (props: FileSelector.Props) => {
  const [localProps] = splitProps(props, ["initialFiles"]);

  const [_state, set] = createStore<FileSelector.State>({
    files: localProps.initialFiles ?? [],
  });

  const State = {
    get files() {
      return _state.files;
    },
  };

  const Api = {
    setFiles(files: File[]) {
      set("files", files);
    },

    addFiles(...filesParams: (File | File[])[]) {
      const files = filesParams.flat();

      set("files", (prev) => [...prev, ...files]);
    },

    removeFiles(...params: (File | File[] | number | number[] | string | string[])[]) {
      const flatParams = params.flat();

      set("files", (prev) => {
        return prev.filter((file, index) => {
          return !flatParams.some((param) => {
            // remover por índice
            if (typeof param === "number") {
              return index === param;
            }

            // remover por nome (string)
            if (typeof param === "string") {
              return file.name === param;
            }

            // remover por referência
            return file === param;
          });
        });
      });
    },

    clear() {
      set("files", []);
    },

    openFileSelector(options?: Partial<FileSelector.Options>) {
      console.log(options);
      const input = document.createElement("input");

      input.type = "file";
      input.style.display = "none";

      if (typeof options?.multiple == "boolean") {
        input.multiple = options.multiple;
      }

      if (typeof options?.accept == "string") {
        input.accept = options.accept;
      }

      input.addEventListener("change", () => {
        const files = Array.from(input.files ?? []);

        if (files.length) {
          const appendFileFn = !!input.accept ? Api.setFiles : Api.addFiles;
          appendFileFn(files);
        }

        input.remove();
      });

      document.body.appendChild(input);
      input.click();
    },
  };

  return [State, Api] as const;
};

export const [FileSelectorContextProvider, useFileSelector] = createContext(factory);
