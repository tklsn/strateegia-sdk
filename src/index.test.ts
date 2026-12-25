import type { AxiosRequestConfig } from "axios";
import { Llm, Notifications, Projects, Support, Templates, Tools, Users } from "./index";

const setup = (Client: any) => {
  const requests: AxiosRequestConfig[] = [];
  const client = new Client({
    securityWorker: (token: string | null) =>
      token ? { headers: { Authorization: `Bearer ${token}` } } : {},
    adapter: async (config: any) => {
      requests.push(config);
      return { data: {}, status: 200, statusText: "OK", headers: {}, config };
    },
  });
  return { client, requests };
};

describe("clients", () => {
  it.each([
    ["users", Users],
    ["projects", Projects],
    ["tools", Tools],
    ["templates", Templates],
    ["notifications", Notifications],
    ["support", Support],
    ["llm", Llm],
  ])("%s points at its own service", (name, Client) => {
    const { client } = setup(Client);
    expect(client.instance.defaults.baseURL).toBe(`https://api.strateegia.digital/${name}`);
  });

  it("signs in with the caller's basic credentials", async () => {
    const { client, requests } = setup(Users);
    await client.v1.signIn({ keep_connected: true }, { headers: { Authorization: "Basic abc" } });
    expect(requests[0]).toMatchObject({ method: "post", url: "/v1/auth/signin" });
    expect(requests[0].headers!.Authorization).toBe("Basic abc");
  });

  it("sends the bearer token on the documented calls", async () => {
    const users = setup(Users);
    users.client.setSecurityData("t");
    await users.client.v1.getUserById();
    expect(users.requests[0].url).toBe("/v1/user/me");

    const projects = setup(Projects);
    projects.client.setSecurityData("t");
    await projects.client.v1.getAllProjectsByUser({ pageable: { page: 0, size: 20 } });
    await projects.client.v1.getProjectById("p");
    await projects.client.v1.getMapById("m");
    expect(projects.requests.map((r) => r.url)).toEqual(["/v1/project", "/v1/project/p", "/v1/map/m"]);

    for (const r of [...users.requests, ...projects.requests]) {
      expect(r.headers!.Authorization).toBe("Bearer t");
    }
  });

  it("sends pagination as top-level query params", async () => {
    const { client, requests } = setup(Projects);
    await client.v1.getAllProjectsByUser({
      title: "a b",
      lab: undefined,
      pageable: { page: 0, size: 20, sort: ["title", "id"] },
    });
    expect(client.instance.getUri(requests[0])).toMatch(
      /\/v1\/project\?title=a\+b&page=0&size=20&sort=title&sort=id$/,
    );
  });

  it("lets callers override the query serializer", async () => {
    const client = new Projects({ paramsSerializer: { serialize: () => "custom" } });
    expect(client.instance.getUri({ url: "/x", params: { a: 1 } })).toMatch(/\/x\?custom$/);
  });
});
