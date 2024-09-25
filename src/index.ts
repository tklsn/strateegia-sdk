import * as projects from "./projects";
import * as templates from "./templates";
import * as tools from "./tools";
import * as users from "./users";
import { convertKeysToSnakeCase } from "./utils/cameltosnake";
export default {
  ...projects,
  ...templates,
  ...tools,
  ...users,
  convertKeysToSnakeCase,
  cksc: convertKeysToSnakeCase,
};
