import { Component, createMemo, onCleanup } from "solid-js";
import { FilePreview } from "../preview";
import StyledAudioFilePreview from "./audio.styled";
import Audio from "@/components/filesPreview/audio/audio";
import { useFileSelector } from "../../fileSelector.context";
import { ClickButtonEvent } from "@/components/button/button";

interface AudioFilePreviewProps extends FilePreview.ItemProps {}

const AudioFilePreview: Component<AudioFilePreviewProps> = (props) => {
  const [state, { removeFiles }] = useFileSelector();

  const src = createMemo(() => URL.createObjectURL(props.file));

  const localState = {
    get src() {
      return src();
    },
  };

  const handleDelete: ClickButtonEvent = () => {
    removeFiles(props.file);
  };

  onCleanup(() => {
    URL.revokeObjectURL(localState.src);
  });

  return (
    <StyledAudioFilePreview>
      <Audio src={localState.src} />

      <StyledAudioFilePreview.RemoveFileButton variant="danger-rounded" onClick={handleDelete}>
        X
      </StyledAudioFilePreview.RemoveFileButton>
    </StyledAudioFilePreview>
  );
};

export default AudioFilePreview;
