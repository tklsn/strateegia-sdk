// Regenerates src/<module>/index.ts from the live Strateegia OpenAPI specs.
// Usage: node generate.cjs [module...]   (default: every module)
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { assignNames, checkNames } = require("./method-names.cjs");

const apis = {
  users: "Users",
  tools: "Tools",
  templates: "Templates",
  projects: "Projects",
  notifications: "Notifications",
  support: "Support",
  llm: "Llm",
  // Disabled for now: handles payments. To enable it, also export it in src/index.ts and build.config.ts.
  // billing: "Billing",
};

// Routes that are not meant for SDK users.
const privateRoute = /\/(internal|[\w-]+-webhook|[\w-]+-test)(\/|$)/;

// Already published with their internal routes; dropping them would break existing users.
const keepPrivateRoutes = ["users", "projects"];

const baseUrl = process.env.STRATEEGIA_API_URL || "https://api.strateegia.digital";

// Pinned so that a regeneration diff only contains API changes.
const generator = "swagger-typescript-api@13.0.22";

const modules = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(apis);
const unknown = modules.filter((module) => !apis[module]);
if (unknown.length) {
  console.error(`Unknown module(s): ${unknown.join(", ")}. Available: ${Object.keys(apis).join(", ")}`);
  process.exit(1);
}

// The generated client relies on axios' default query format (`pageable[page]=0`),
// but the specs declare exploded params (`page=0`).
function useQuerySerializer(source) {
  const replacements = [
    ['import axios from "axios";', 'import axios from "axios";\nimport { serializeQuery } from "../utils/serializequery";'],
    ["axios.create({\n", "axios.create({\n      paramsSerializer: { serialize: serializeQuery },\n"],
  ];
  return replacements.reduce((result, [from, to]) => {
    if (result.split(from).length !== 2) throw new Error(`Expected exactly one ${JSON.stringify(from)} in generated code`);
    return result.replace(from, to);
  }, source);
}

const namesFile = path.join(__dirname, "method-names.json");

function main() {
  const names = JSON.parse(fs.readFileSync(namesFile, "utf8"));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "strateegia-sdk-"));
  try {
    const sources = {};
    // Generate everything first: src/ is only touched if all modules succeed.
    for (const module of modules) {
      const url = `${baseUrl}/${module}/v3/api-docs`;
      const spec = path.join(tmp, `${module}.json`);
      execFileSync("curl", ["-fsSL", "--retry", "2", "-o", spec, url], { stdio: "inherit" });

      const document = JSON.parse(fs.readFileSync(spec, "utf8"));
      const { paths } = document;
      if (!paths || !Object.keys(paths).length) throw new Error(`${url} has no paths`);

      if (!keepPrivateRoutes.includes(module)) {
        for (const route of Object.keys(paths).filter((route) => privateRoute.test(route))) {
          console.log(`Skipping ${module}${route}`);
          delete paths[route];
        }
      }
      names[module] = assignNames(paths, names[module]);
      fs.writeFileSync(spec, JSON.stringify(document));

      execFileSync(
        "npx",
        [
          "--yes", generator,
          "-p", spec,
          "-o", path.join(tmp, module),
          "-n", "index.ts",
          "--axios",
          "--api-class-name", apis[module],
          "-r", "--route-types",
        ],
        { stdio: "inherit" },
      );
      sources[module] = useQuerySerializer(fs.readFileSync(path.join(tmp, module, "index.ts"), "utf8"));
      checkNames(sources[module], paths, names[module]);
    }

    for (const module of modules) {
      const target = path.join(__dirname, "src", module, "index.ts");
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, sources[module]);
      console.log(`Updated ${path.relative(__dirname, target)}`);
    }
    fs.writeFileSync(namesFile, `${JSON.stringify(names, null, 2)}\n`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

try {
  main();
} catch (err) {
  console.error(`Generation failed: ${err.message}`);
  process.exit(1);
}
