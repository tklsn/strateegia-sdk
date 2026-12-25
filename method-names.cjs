// Keeps method names stable between generations.
//
// The generator numbers repeated names (`delete`, `delete1`...) in spec order, so a new endpoint could
// make an existing method call something else. method-names.json records which name belongs to each
// endpoint: recorded names never change, and new endpoints get a name nobody has used.
const verbs = ["get", "post", "put", "patch", "delete", "head", "options"];

const endpointKey = (verb, route) => `${verb.toUpperCase()} ${route.replace(/\$?\{[^}]*\}/g, "{}")}`;

const pascalCase = (text) =>
  text.split(/[^A-Za-z0-9]+/).filter(Boolean).map((word) => word[0].toUpperCase() + word.slice(1)).join("");

function pickName({ operationId, tags = [] }, used) {
  // springdoc adds `_1` to repeated ids, also in spec order.
  const base = operationId.replace(/_\d+$/, "");
  if (!used.has(base)) return base;

  const resource = pascalCase((tags[0] || "").replace(/(-rest)?-controller$/, ""));
  const name = base + resource;
  let candidate = name;
  for (let i = 2; used.has(candidate); i++) candidate = `${name}${i}`;
  return candidate;
}

// Sets every operationId in `paths` to its final name. Returns the updated record, which also keeps
// endpoints that left the API so that their names are not reused.
function assignNames(paths, recorded = {}) {
  const names = { ...recorded };
  const used = new Set(Object.values(names));
  const operations = Object.entries(paths)
    .flatMap(([route, item]) =>
      verbs.filter((verb) => item[verb]).map((verb) => ({ key: endpointKey(verb, route), operation: item[verb] })),
    )
    .sort((a, b) => (a.key < b.key ? -1 : 1));

  for (const { key, operation } of operations) {
    if (!names[key]) {
      names[key] = pickName(operation, used);
      used.add(names[key]);
    }
    operation.operationId = names[key];
  }
  return Object.fromEntries(Object.entries(names).sort(([a], [b]) => (a < b ? -1 : 1)));
}

// Reads `endpoint -> method name` back from a generated client.
function readNames(source) {
  const names = {};
  const pattern = /^    (\w+): \((?:(?!^    \w+: \()[\s\S])*?path: `([^`]*)`,\s*method: "(\w+)"/gm;
  for (const [, name, route, verb] of source.matchAll(pattern)) names[endpointKey(verb, route)] = name;
  return names;
}

// Fails if the generated client does not use exactly the assigned names.
function checkNames(source, paths, names) {
  const generated = readNames(source);
  const expected = Object.entries(paths).flatMap(([route, item]) =>
    verbs.filter((verb) => item[verb]).map((verb) => endpointKey(verb, route)),
  );
  const wrong = expected.filter((key) => generated[key] !== names[key]);
  if (wrong.length) {
    throw new Error(
      `Unexpected method names:\n${wrong.map((key) => `  ${key}: expected ${names[key]}, got ${generated[key]}`).join("\n")}`,
    );
  }
}

module.exports = { assignNames, checkNames, readNames };
