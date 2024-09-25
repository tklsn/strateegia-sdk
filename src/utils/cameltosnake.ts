import _ from "lodash";

export function convertKeysToSnakeCase(obj) {
  if (typeof obj !== "object" || obj === null) {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(convertKeysToSnakeCase);
  }

  const newObj = {};

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const snakeKey = _.snakeCase(key);
      newObj[snakeKey] = convertKeysToSnakeCase(obj[key]);
    }
  }

  return newObj;
}
