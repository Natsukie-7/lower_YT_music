import {
  createSignal,
  Show,
  splitProps,
  type JSX,
  type Component,
  type ComponentProps,
  type Signal,
  createUniqueId,
} from "solid-js";

import StyledTextarea from "./textarea.styled";
import { createEffectOn } from "@/tools/createEffectOn";
import withDefaults from "@/tools/withDefaults";

export interface BasicTextareaProps extends ComponentProps<"textarea"> {
  label?: string;
  signal?: Signal<string>;
  initialValue?: string;
  handleChange?: (this: HTMLTextAreaElement, value: string) => void;
  regex?: RegExp;
  autoresize?: boolean;
}

const Textarea: Component<BasicTextareaProps> = (props) => {
  const defaultProps: BasicTextareaProps = {
    id: createUniqueId(),
    autoresize: true,
  };

  const mergedProps = withDefaults(defaultProps, props);
  const [localProps, textareaProps] = splitProps(mergedProps, [
    "label",
    "signal",
    "initialValue",
    "handleChange",
    "regex",
    "autoresize",
  ]);

  localProps.autoresize;

  let textareaRef!: HTMLTextAreaElement;

  const [value, setValue] = localProps.signal || createSignal(localProps.initialValue || "");

  const onInput: JSX.InputEventHandlerUnion<HTMLTextAreaElement, InputEvent> = (e) => {
    if (localProps.regex) {
      e.currentTarget.value = e.currentTarget.value.replace(localProps.regex, "");
    }

    setValue(e.currentTarget.value);

    if (typeof textareaProps.onInput === "function") {
      textareaProps.onInput(e);
    }
  };

  createEffectOn(value, (val) => {
    if (localProps.autoresize) {
      textareaRef.style.height = "auto";
      textareaRef.style.height = `${textareaRef.scrollHeight}px`;
    }

    if (typeof localProps.handleChange === "function") {
      localProps.handleChange.call(textareaRef, val);
    }
  });

  return (
    <StyledTextarea.Wrapper>
      <Show when={localProps.label} keyed>
        {(labelValue) => (
          <StyledTextarea.Label for={textareaProps.id}>{labelValue}</StyledTextarea.Label>
        )}
      </Show>

      <StyledTextarea
        {...textareaProps}
        ref={textareaRef}
        value={value()}
        onInput={onInput}
        autoresize={localProps.autoresize || true}
      />
    </StyledTextarea.Wrapper>
  );
};

export default Textarea;
