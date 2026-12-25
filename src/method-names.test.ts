import { readFileSync } from "node:fs";
import { assignNames, checkNames, readNames } from "../method-names.cjs";

const op = (operationId: string, tag = "thing-controller") => ({ operationId, tags: [tag] });

describe("method names", () => {
  it("keeps recorded names when a new endpoint takes their operationId", () => {
    const paths = {
      "/v1/new/{id}": { delete: op("delete", "new-thing-controller") },
      "/v1/old/{oldId}": { delete: op("delete_1") },
    };
    const names = assignNames(paths, { "DELETE /v1/old/{}": "delete" });
    expect(names).toEqual({ "DELETE /v1/old/{}": "delete", "DELETE /v1/new/{}": "deleteNewThing" });
    expect(paths["/v1/old/{oldId}"].delete.operationId).toBe("delete");
  });

  it("does not depend on the order of the spec", () => {
    const entries = () => ["/a", "/b", "/c"].map((path, i) => [path, { get: op(i ? `get_${i}` : "get") }]);
    const names = assignNames(Object.fromEntries(entries()));
    expect(assignNames(Object.fromEntries(entries().reverse()))).toEqual(names);
    expect(new Set(Object.values(names)).size).toBe(3);
  });

  it("does not reuse the name of a removed endpoint", () => {
    const names = assignNames({ "/b": { get: op("list") } }, { "GET /a": "list" });
    expect(names).toEqual({ "GET /a": "list", "GET /b": "listThing" });
  });

  it("rejects a client that does not use the assigned names", () => {
    const source = "    other: (id: string) =>\n      this.request({\n        path: `/a/${id}`,\n        method: \"GET\",";
    expect(() => checkNames(source, { "/a/{id}": { get: op("list") } }, { "GET /a/{}": "list" })).toThrow(
      "expected list, got other",
    );
  });

  const recorded = JSON.parse(readFileSync("method-names.json", "utf8"));
  it.each(Object.keys(recorded))("%s matches method-names.json", (module) => {
    const generated = readNames(readFileSync(`src/${module}/index.ts`, "utf8"));
    expect(Object.keys(generated).length).toBeGreaterThan(0);
    expect(recorded[module]).toMatchObject(generated);
  });
});
