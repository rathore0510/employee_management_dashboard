import { apiClient } from "./apiClient";

export const getEmployees = async () => {
  const response = await apiClient.get("/users");
  return response.data;
};

export const addEmployee = async (employeeData) => {
  const response = await apiClient.post("/users/add", employeeData);
  return response.data;
};