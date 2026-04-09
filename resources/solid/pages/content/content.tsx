import { decodeDoubleB64Id } from "@/tools/double64encode";
import { useParams, useNavigate } from "@solidjs/router";
import { Component, Show, createSignal } from "solid-js";
import { createStore } from "solid-js/store";
import {
  createItemFileQuery,
  useDeleteFileMutation,
  useUpdateFileMutation,
} from "./content.service";
import StyledContent from "./content.styled";
import Audio from "@/components/filesPreview/audio/audio";
import { useApplication } from "@/components/application/application.context";
import Button from "@/components/button/button";
import Input from "@/components/input";
import Textarea from "@/components/textarea/textarea";
import { WarningSwal, SuccessSwal } from "@/tools/Swal";
import createSignalAdapter from "@/tools/createSignalAdapter";

export namespace ContentInterface {
  export interface Props {}

  export interface Form {
    title: string;
    description: string;
  }
}

const _Content: Component<ContentInterface.Props> = () => {
  const [app] = useApplication();
  const params = useParams<{ fileId: string }>();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = createSignal(false);
  const [form, setForm] = createStore<ContentInterface.Form>({
    title: "",
    description: "",
  });

  const fileId = () => decodeDoubleB64Id(params.fileId)!;
  const fileQuery = createItemFileQuery(fileId());
  const deleteFileMutation = useDeleteFileMutation();
  const updateFileMutation = useUpdateFileMutation();

  const canEditFile = () => fileQuery.data?.user.id == app.user.id;

  const syncFormInputs = (key: keyof typeof form) =>
    createSignalAdapter<string>(
      () => form[key] ?? "",
      (value) => setForm(key, value ?? null)
    );

  const handleEdit = () => {
    if (fileQuery.data) {
      setForm({
        title: fileQuery.data.title,
        description: fileQuery.data.description,
      });
      setIsEditing(true);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setForm({
      title: "",
      description: "",
    });
  };

  const handleUpdate = async () => {
    if (!form.title.trim() || !form.description.trim()) {
      await WarningSwal.fire({
        title: "Atenção",
        text: "Preencha todos os campos obrigatórios",
      });
      return;
    }

    try {
      await updateFileMutation.mutateAsync({
        fileId: fileId(),
        payload: {
          title: form.title,
          description: form.description,
        },
      });

      await SuccessSwal.fire({
        title: "Sucesso",
        text: "Arquivo atualizado com sucesso!",
      });

      setIsEditing(false);
      fileQuery.refetch();
    } catch (error) {
      await WarningSwal.fire({
        title: "Erro",
        text: "Erro ao atualizar o arquivo",
      });
    }
  };

  const handleDelete = async () => {
    const result = await WarningSwal.fire({
      title: "Confirmar exclusão",
      text: "Tem certeza que deseja excluir este arquivo? Esta ação não pode ser desfeita.",
      icon: "warning",
    });

    if (result.isConfirmed) {
      try {
        await deleteFileMutation.mutateAsync(fileId());
        await SuccessSwal.fire({
          title: "Excluído",
          text: "Arquivo excluído com sucesso!",
        });
        navigate("/");
      } catch (error) {
        await WarningSwal.fire({
          title: "Erro",
          text: "Erro ao excluir o arquivo",
        });
      }
    }
  };

  return (
    <StyledContent>
      <Show when={!fileQuery.isLoading} fallback={<p>Carregando...</p>}>
        <Show when={fileQuery.data} fallback={<p>Arquivo não encontrado</p>}>
          {(file) => {
            const fileUrl = `/files/${file().id}`;

            return (
              <>
                {/* Header */}
                <section>
                  <Show
                    when={!isEditing()}
                    fallback={
                      <>
                        <Input
                          signal={syncFormInputs("title")}
                          label="Titulo: *"
                          placeholder="Digite o título"
                        />
                        <Textarea
                          label="Descrição: *"
                          signal={syncFormInputs("description")}
                          autoresize
                          placeholder="Digite a descrição"
                        />
                        <div style={{ display: "flex", gap: "10px", "margin-top": "10px" }}>
                          <Button variant="primary" onClick={handleUpdate}>
                            Salvar
                          </Button>
                          <Button variant="danger" onClick={handleCancelEdit}>
                            Cancelar
                          </Button>
                        </div>
                      </>
                    }
                  >
                    <>
                      <h1>{file().title}</h1>
                      <p>{file().description}</p>
                      <p>Criado por: {file().user.name}</p>

                      <Show when={canEditFile()}>
                        <div style={{ display: "flex", gap: "10px", "margin-top": "10px" }}>
                          <Button variant="primary" onClick={handleEdit}>
                            Editar
                          </Button>
                          <Button variant="danger" onClick={handleDelete}>
                            Excluir
                          </Button>
                        </div>
                      </Show>
                    </>
                  </Show>
                </section>

                {/* Player */}
                <section>
                  {file().mimeType.startsWith("audio/") && (
                    <Audio src={`data:${file().mimeType};base64,${file().src}`} />
                  )}
                </section>

                <section>
                  <a href={`data:${file().mimeType};base64,${file().src}`} download={file().title}>
                    Baixar arquivo
                  </a>
                </section>

                {/* Infos */}
                <section>
                  <small>Criado em: {new Date(file().createdAt).toLocaleString()}</small>
                  <br />
                  <small>Atualizado em: {new Date(file().updatedAt).toLocaleString()}</small>
                </section>
              </>
            );
          }}
        </Show>
      </Show>
    </StyledContent>
  );
};

const Content: Component = () => {
  return <_Content />;
};

export default Content;
