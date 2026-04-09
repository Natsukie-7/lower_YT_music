import { Component, For, Show } from "solid-js";
import { useFileSelector } from "../fileSelector.context";
import { Dynamic } from "solid-js/web";
import AudioFilePreview from "./audio/audio";
import StyledPreview from "./preview.styled";

export namespace FilePreview {
  export interface Props {}

  export interface ItemProps {
    file: File;
  }
}

const Preview: Component<FilePreview.Props> = (props) => {
  const [state] = useFileSelector();

  return (
    <Show when={state.files} keyed>
      {PreviewList}
    </Show>
  );
};

export default Preview;

function PreviewList(files: File[]) {
  return (
    <StyledPreview>
      <For each={files}>{_Preview}</For>
    </StyledPreview>
  );
}

_Preview.format = {
  audio: AudioFilePreview,
} as Record<"audio", Component<FilePreview.ItemProps>>;
function _Preview(file: File) {
  const previewType = file.type.split("/")[0] as keyof typeof _Preview.format;

  return <Dynamic component={_Preview.format[previewType]} file={file} />;
}
