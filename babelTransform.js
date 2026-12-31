import babelJest from "babel-jest";
import customPlugin from "./custom-plugin.js";

const useCustomPlugin = true;
const importMetaPlugin = useCustomPlugin ? customPlugin : "babel-plugin-transform-import-meta";
console.log(`useCustomPlugin: ${useCustomPlugin}`);

export function process(sourceText, sourcePath, options) {
  const babelTransformer = babelJest.createTransformer({
    presets: [["@babel/preset-env"]],
    plugins: [importMetaPlugin],
    babelrc: false,
    configFile: false,
  });

  const result = babelTransformer.process(sourceText, sourcePath, options);
  if (sourcePath.endsWith("foo.js")) {
    console.log(`--- FINAL OUTPUT (useCustomPlugin=${useCustomPlugin}) ---\n` + result.code);
  }

  return result;
}
