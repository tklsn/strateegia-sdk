import { defineBuildConfig } from "unbuild";

export default defineBuildConfig({
  entries: [
    "src/index.ts",
    "src/llm",
    "src/notifications",
    "src/projects",
    "src/support",
    "src/templates",
    "src/tools",
    "src/users",
  ],
  declaration: "compatible",
  rollup: {
    emitCJS: true,
  },
});
