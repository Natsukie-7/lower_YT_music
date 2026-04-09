import { Component } from "solid-js";
import { createStore } from "solid-js/store";
import StyledNew from "./new.styled";
import Button, { ClickButtonEvent } from "@/components/button/button";
import Input from "@/components/input";
import Textarea from "@/components/textarea/textarea";
import FileSelector from "@/components/fileSelector";
import { useFileSelector } from "@/components/fileSelector/fileSelector.context";
import createSignalAdapter from "@/tools/createSignalAdapter";
import ValidateNewForm from "./new.validation";
import { WarningSwal } from "@/tools/Swal";
import createNewFileMutation from "./new.service";
import { useNavigate } from "@solidjs/router";
import { encodeDoubleB64Id } from "@/tools/double64encode";

export namespace NewInterface {
  export interface Props {}

  export interface Form {
    title: string | null;
    description: string | null;
    file: File | null;
  }

  export type SubmitForm = {
    [K in keyof Form]: NonNullable<Form[K]>;
  };
  export type InputForm = Omit<Form, "file">;
}

const _New: Component<NewInterface.Props> = (props) => {
  const navigate = useNavigate();
  const [fileSelectorState] = useFileSelector();

  const submitFileMutation = createNewFileMutation();

  const [form, setForm] = createStore<NewInterface.InputForm>({
    title: null,
    description: null,
  });

  const localState = {
    get buttonLabel() {
      const [file] = fileSelectorState.files;
      if (!file) {
        return "Escolher arquivo";
      }

      return file.name;
    },
    get form(): NewInterface.Form {
      return { ...form, file: fileSelectorState.files[0] || null };
    },
  };

  const syncFormInputs = (key: keyof typeof form) =>
    createSignalAdapter<string>(
      () => form[key] ?? "",
      (value) => setForm(key, value ?? null)
    );

  const handleSubmit: ClickButtonEvent = async () => {
    const form = localState.form;

    const [isValid, invalidFields] = ValidateNewForm(form);

    if (!isValid) {
      const [invalidField] = invalidFields;

      if (invalidField) {
        await WarningSwal.fire({ title: "Atenção", text: "Preencha todos os campos obrigatorios" });
      }

      return;
    }

    const file = await submitFileMutation.mutateAsync(form as NewInterface.SubmitForm);

    navigate(`/${encodeDoubleB64Id(file.id)}`);
  };

  return (
    <StyledNew>
      <h1>Adicionar conteúdo</h1>

      <Input label="Titulo: *" signal={syncFormInputs("title")} />

      <Textarea label="Descrição: *" signal={syncFormInputs("description")} autoresize />

      <StyledNew.FilesWrapper>
        <FileSelector.Selector>{localState.buttonLabel}</FileSelector.Selector>
        <FileSelector.Preview />
      </StyledNew.FilesWrapper>

      <Button variant="primary" onClick={handleSubmit}>
        Enviar
      </Button>
    </StyledNew>
  );
};

const New: Component<NewInterface.Props> = (props) => {
  return (
    <FileSelector>
      <_New />
    </FileSelector>
  );
};

export default New;
