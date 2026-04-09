import { mergeProps } from "solid-js";

export default function withDefaults<T>(defaults: T, props: Partial<T>): T {
  return mergeProps(defaults, props) as T;
}
