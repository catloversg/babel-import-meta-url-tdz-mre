import { createRequire as e } from "module";
let require = e(import.meta.url);
export const url = new URL(".", import.meta.url).pathname;
