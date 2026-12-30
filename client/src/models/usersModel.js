import { httpClient } from "../api/httpClient.js";

export const usersModel = {
  list: async () => (await httpClient.get("/users")).data,
};
