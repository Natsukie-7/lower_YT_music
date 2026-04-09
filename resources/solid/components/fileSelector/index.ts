import { FileSelectorContextProvider } from "./fileSelector.context";
import Preview from "./preview/preview";
import Selector from "./selector/selector";

const FileSelector = Object.assign(FileSelectorContextProvider, { Selector, Preview });

export default FileSelector;
