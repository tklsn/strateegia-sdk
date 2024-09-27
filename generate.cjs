const { exec } = require("child_process");

const apis = {
  users: "Users",
  tools: "Tools",
  templates: "Templates",
  projects: "Projects",
};

const baseUrl = "https://api.strateegia.digital";

Object.keys(apis).forEach((module) => {
  const command = `npx swagger-typescript-api -p "${baseUrl}/${module}/v3/api-docs" -o "src/${module}" -n 'index.ts' --axios --api-class-name "${apis[module]}" -r --route-types`;

  exec(command, (err, stdout, stderr) => {
    if (err) {
      console.error(`Error: ${err.message}`);
      return;
    }
    console.log(stdout);
    console.error(stderr);
  });
});
