import api from "./client";

export const getTeachersApi = async () => {
  const response = await api.get("/api/v1/teachers");
  return response.data;
};
