import { createStore } from "solid-js/store";

if (typeof window == "undefined") {
  throw new Error("Window not loaded");
}

const [_windowSize, setWindowSize] = createStore({
  width: 0,
  height: 0,
});

type SyncFn = (() => void) & { frame?: number };
const syncWindowSize: SyncFn = () => {
  if (syncWindowSize.frame) {
    cancelAnimationFrame(syncWindowSize.frame);
  }

  syncWindowSize.frame = requestAnimationFrame(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (_windowSize.width !== width) {
      setWindowSize("width", width);
    }

    if (_windowSize.height !== height) {
      setWindowSize("height", height);
    }
  });
};

syncWindowSize();
window.addEventListener("resize", syncWindowSize);

export const BREAKPOINT = {
  MOBILE: 768,
  TABLET: 1024,
};

export default function useWindowSize() {
  return {
    get width() {
      return _windowSize.width;
    },
    get height() {
      return _windowSize.height;
    },
    get onMobile() {
      return _windowSize.width < BREAKPOINT.MOBILE;
    },
    get onTablet() {
      return _windowSize.width < BREAKPOINT.TABLET;
    },
    get onDesktop() {
      return ![this.onMobile, this.onTablet].some(Boolean);
    },
  };
}
