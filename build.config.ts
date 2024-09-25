import { defineBuildConfig } from "unbuild";

export default defineBuildConfig({
  entries: [
    "src/index.ts",
    "src/projects",
    "src/templates",
    "src/tools",
    "src/users",
  ],
  declaration: "compatible",
  rollup: {
    emitCJS: true,
  },
});
