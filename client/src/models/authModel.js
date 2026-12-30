import { httpClient } from "../api/httpClient.js";

export const authModel = {
  currentUser: async () => (await httpClient.get("/me")).data,
  register: async (credentials) =>
    (await httpClient.post("/auth/register", credentials)).data,
  login: async (credentials) =>
    (await httpClient.post("/auth/login", credentials)).data,
  logout: async () => (await httpClient.post("/auth/logout")).data,
};
