import { Component, splitProps } from "solid-js";
import { FileSelector, useFileSelector } from "../fileSelector.context";
import Button, { ButtonInterface } from "@/components/button/button";
import withDefaults from "@/tools/withDefaults";

interface SelectorProps
  extends Partial<FileSelector.Options>, Omit<ButtonInterface.Props, "onClick"> {}

const defaultProps: FileSelector.Options = {
  accept: ".mp3,.wav,.ogg",
  multiple: false,
};

const Selector: Component<SelectorProps> = (props) => {
  const mergedProps = withDefaults<SelectorProps>(defaultProps, props);
  const [fileSelectorProps, localProps, buttonProps] = splitProps(
    mergedProps,
    ["accept", "multiple"],
    ["children"]
  );

  const [, { openFileSelector }] = useFileSelector();

  const handleClick = () => {
    openFileSelector(fileSelectorProps);
  };

  return (
    <Button {...buttonProps} onClick={handleClick}>
      {localProps.children}
    </Button>
  );
};

export default Selector;
