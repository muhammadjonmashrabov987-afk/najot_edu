import api from "./client";

export const getStudentsApi = async () => {
  const response = await api.get("/api/v1/students");
  return response.data;
};
