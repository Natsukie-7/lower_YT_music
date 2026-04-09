import { render } from "solid-js/web";
import { createComponent } from "solid-js";
import solidJsRouter from "./routes";
import tippy from "tippy.js";

const root = document.getElementById("root");
if (!root) {
  throw new Error("#app not found");
}

tippy.setDefaultProps({
  theme: "app",
  arrow: true,
  delay: [0, 0],
  duration: [0, 0],
});

render(() => createComponent(solidJsRouter, {}), root);
